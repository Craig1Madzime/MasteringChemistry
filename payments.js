const express = require('express');
const { v4: uuid } = require('uuid');
const { db } = require('../db');
const { requireAuth } = require('../auth');
const paypal = require('../providers/paypal');
const orange = require('../providers/orange');

const router = express.Router();

function getOrCreatePendingEnrollment(userId, courseId) {
  let enrollment = db.get('enrollments')
    .find({ userId, courseId, status: 'pending' }).value();
  if (!enrollment) {
    enrollment = { id: uuid(), userId, courseId, status: 'pending', createdAt: new Date().toISOString() };
    db.get('enrollments').push(enrollment).write();
  }
  return enrollment;
}

function markPaid(paymentReference) {
  const payment = db.get('payments').find({ reference: paymentReference }).value();
  if (!payment) return;
  db.get('payments').find({ reference: paymentReference }).assign({ status: 'success' }).write();
  db.get('enrollments').find({ id: payment.enrollmentId }).assign({ status: 'paid' }).write();
}

function markFailed(paymentReference) {
  db.get('payments').find({ reference: paymentReference }).assign({ status: 'failed' }).write();
}

// ---------------------------------------------------------------------
// PayPal
// ---------------------------------------------------------------------

// PayPal automatically appends its own ?token=ORDER_ID&PayerID=... onto
// whatever return_url we give it, so we don't need to build that
// ourselves - we just tag our own ?provider=paypal onto the base url.
router.post('/paypal/initialize', requireAuth, async (req, res) => {
  try {
    const { courseId } = req.body || {};
    const course = db.get('courses').find({ id: courseId }).value();
    if (!course) return res.status(404).json({ error: 'Course not found.' });
    if (!process.env.PAYPAL_CLIENT_ID || !process.env.PAYPAL_CLIENT_SECRET) {
      return res.status(500).json({ error: 'PayPal is not configured yet. Add PAYPAL_CLIENT_ID/SECRET to the server .env file.' });
    }

    const enrollment = getOrCreatePendingEnrollment(req.user.id, course.id);

    const { orderId, approvalUrl } = await paypal.createOrder({
      amount: course.price,
      currency: course.currency,
      customId: enrollment.id,
      description: course.title,
      returnUrl: `${process.env.PUBLIC_BASE_URL}/?view=payment-complete&provider=paypal`,
      cancelUrl: `${process.env.PUBLIC_BASE_URL}/#/course/${course.id}`
    });

    db.get('payments').push({
      id: uuid(), enrollmentId: enrollment.id, provider: 'paypal', reference: orderId,
      amount: course.price, currency: course.currency, status: 'initialized',
      createdAt: new Date().toISOString()
    }).write();

    res.json({ approvalUrl, orderId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Something went wrong starting the PayPal payment.' });
  }
});

// Student lands back here after approving on PayPal's site. The front end
// calls this with the order id from the ?token= query param PayPal added.
router.post('/paypal/capture', requireAuth, async (req, res) => {
  try {
    const { orderId } = req.body || {};
    const payment = db.get('payments').find({ reference: orderId, provider: 'paypal' }).value();
    if (!payment) return res.status(404).json({ error: 'Payment not found.' });

    const result = await paypal.captureOrder(orderId);
    if (result.status === 'COMPLETED') {
      markPaid(orderId);
      return res.json({ status: 'success' });
    }
    markFailed(orderId);
    res.json({ status: 'failed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Could not confirm the PayPal payment.' });
  }
});

// ---------------------------------------------------------------------
// Orange Money
// ---------------------------------------------------------------------

router.post('/orange/initialize', requireAuth, async (req, res) => {
  try {
    const { courseId } = req.body || {};
    const course = db.get('courses').find({ id: courseId }).value();
    if (!course) return res.status(404).json({ error: 'Course not found.' });
    if (!process.env.ORANGE_MERCHANT_KEY || !process.env.ORANGE_AUTH_HEADER) {
      return res.status(500).json({ error: 'Orange Money is not configured yet. Add your Orange merchant credentials to the server .env file.' });
    }

    const enrollment = getOrCreatePendingEnrollment(req.user.id, course.id);
    const orderId = `enr-${enrollment.id}-${Date.now()}`;

    const { payToken, paymentUrl } = await orange.createWebPayment({
      amount: course.price,
      currency: course.currency,
      orderId,
      reference: course.title.slice(0, 50),
      returnUrl: `${process.env.PUBLIC_BASE_URL}/?view=payment-complete&provider=orange&reference=${encodeURIComponent(orderId)}`,
      cancelUrl: `${process.env.PUBLIC_BASE_URL}/#/course/${course.id}`,
      notifUrl: `${process.env.PUBLIC_BASE_URL}/api/payments/orange/notif`
    });

    db.get('payments').push({
      id: uuid(), enrollmentId: enrollment.id, provider: 'orange', reference: orderId,
      payToken, amount: course.price, currency: course.currency, status: 'initialized',
      createdAt: new Date().toISOString()
    }).write();

    res.json({ paymentUrl, reference: orderId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Something went wrong starting the Orange Money payment.' });
  }
});

// Student lands back here after confirming (or cancelling) on Orange's
// hosted payment page. We re-check directly with Orange rather than
// trusting the redirect.
router.get('/orange/verify/:reference', requireAuth, async (req, res) => {
  try {
    const payment = db.get('payments').find({ reference: req.params.reference, provider: 'orange' }).value();
    if (!payment) return res.status(404).json({ error: 'Payment not found.' });

    const status = await orange.checkTransactionStatus({
      orderId: payment.reference, amount: payment.amount, payToken: payment.payToken
    });
    if (status === 'SUCCESS') markPaid(payment.reference);
    else if (status === 'FAILED' || status === 'EXPIRED') markFailed(payment.reference);

    res.json({ status: status === 'SUCCESS' ? 'success' : status.toLowerCase() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Could not verify the Orange Money payment.' });
  }
});

// Orange's server-to-server notification. Orange's own payload isn't
// cryptographically signed the way Paystack's is, so rather than trust it
// outright we use it only to know WHICH payment to re-check, then ask
// Orange directly via transactionstatus for the real answer.
router.post('/orange/notif', express.json(), async (req, res) => {
  try {
    const orderId = req.body?.order_id || req.body?.orderId;
    const payment = db.get('payments').find({ reference: orderId, provider: 'orange' }).value();
    if (!payment) return res.sendStatus(200); // unknown reference, nothing to do
    const status = await orange.checkTransactionStatus({
      orderId: payment.reference, amount: payment.amount, payToken: payment.payToken
    });
    if (status === 'SUCCESS') markPaid(payment.reference);
    else if (status === 'FAILED' || status === 'EXPIRED') markFailed(payment.reference);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

// ---------------------------------------------------------------------
// Shared: student's own enrollments, teacher's overview
// ---------------------------------------------------------------------

router.get('/my-enrollments', requireAuth, (req, res) => {
  const enrollments = db.get('enrollments').filter({ userId: req.user.id }).value();
  const withCourses = enrollments.map(e => ({
    ...e, course: db.get('courses').find({ id: e.courseId }).value()
  }));
  res.json({ enrollments: withCourses });
});

router.get('/admin/overview', requireAuth, (req, res) => {
  if (req.user.role !== 'teacher') return res.status(403).json({ error: 'Teacher access only.' });
  const enrollments = db.get('enrollments').value().map(e => ({
    ...e,
    user: db.get('users').find({ id: e.userId }).value(),
    course: db.get('courses').find({ id: e.courseId }).value()
  }));
  const paid = enrollments.filter(e => e.status === 'paid');
  const revenueByCurrency = {};
  paid.forEach(e => {
    const cur = e.course?.currency || 'USD';
    revenueByCurrency[cur] = (revenueByCurrency[cur] || 0) + (e.course?.price || 0);
  });
  res.json({
    totalStudents: db.get('users').filter({ role: 'student' }).size().value(),
    totalPaidEnrollments: paid.length,
    revenueByCurrency,
    enrollments: enrollments.map(e => ({
      id: e.id, status: e.status, createdAt: e.createdAt,
      studentName: e.user?.name, studentEmail: e.user?.email,
      courseTitle: e.course?.title
    }))
  });
});

module.exports = router;

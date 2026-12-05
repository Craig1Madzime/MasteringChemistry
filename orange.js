// Orange Money Web Payment API — https://developer.orange.com/apis/om-webpay
//
// IMPORTANT, read before going live:
// Unlike Paystack/PayPal this is NOT self-serve. Orange Money is a closed
// ecosystem: you must register as an "Orange Money merchant" in person at
// an Orange store in Botswana (KYC/KYA checks apply), and only then will
// Orange issue you:
//   - a merchant_key
//   - an auth_header (client id/secret, used as Basic-auth to get a token)
//   - the exact country "segment" to use in the API path (ORANGE_SEGMENT
//     below) and the currency your account settles in
// Put those into .env once Orange gives them to you. Until then, use the
// 'dev' sandbox segment Orange provides during integration testing.
//
// Flow used here:
//   1. getAccessToken()        — OAuth2 client-credentials grant.
//   2. createWebPayment()      — opens a payment, returns a payment_url to
//                                 redirect the student to (they confirm with
//                                 an OTP sent to their phone via USSD).
//   3. checkTransactionStatus() — re-confirm a payment's real status
//                                 directly with Orange (used both for the
//                                 return page and the webhook).

const fetch = require('node-fetch');

const API_BASE = 'https://api.orange.com';

function segment() {
  // 'dev' = Orange's shared sandbox for integration testing.
  // Once Orange approves you as a live merchant in Botswana, they will
  // tell you the production segment to use instead (set ORANGE_SEGMENT).
  return process.env.ORANGE_SEGMENT || 'dev';
}

async function getAccessToken() {
  const res = await fetch(`${API_BASE}/oauth/v3/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${process.env.ORANGE_AUTH_HEADER}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error_description || 'Could not authenticate with Orange Money.');
  return data.access_token;
}

// amount: a number. currency: the code Orange assigned your merchant
// account (confirm with Orange — do not assume). orderId: our own unique
// reference. returnUrl/cancelUrl: where the student lands back on our
// site. notifUrl: our server-to-server webhook Orange will call.
async function createWebPayment({ amount, currency, orderId, reference, returnUrl, cancelUrl, notifUrl }) {
  const token = await getAccessToken();
  const res = await fetch(`${API_BASE}/orange-money-webpay/${segment()}/v1/webpayment`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      merchant_key: process.env.ORANGE_MERCHANT_KEY,
      currency,
      order_id: orderId,
      amount: Number(amount),
      return_url: returnUrl,
      cancel_url: cancelUrl,
      notif_url: notifUrl,
      lang: 'en',
      reference: reference || orderId
    })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || data.description || 'Orange Money could not start the payment.');
  return { payToken: data.pay_token, paymentUrl: data.payment_url, notifToken: data.notif_token };
}

// Re-checks a payment directly with Orange. Always trust this over a
// webhook body or a redirect query string alone.
async function checkTransactionStatus({ orderId, amount, payToken }) {
  const token = await getAccessToken();
  const res = await fetch(`${API_BASE}/orange-money-webpay/${segment()}/v1/transactionstatus`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ order_id: orderId, amount: Number(amount), pay_token: payToken })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Could not check the Orange Money transaction status.');
  return data.status; // INITIATED | PENDING | EXPIRED | SUCCESS | FAILED
}

module.exports = { createWebPayment, checkTransactionStatus };

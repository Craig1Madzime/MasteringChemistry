const express = require('express');
const { db } = require('../db');
const { requireAuth } = require('../auth');

const router = express.Router();

// A logged-in student's view of a course: full lesson list if they have a
// paid enrollment, otherwise just free-preview lessons.
router.get('/course/:courseId', requireAuth, (req, res) => {
  const course = db.get('courses').find({ id: req.params.courseId }).value();
  if (!course) return res.status(404).json({ error: 'Course not found.' });

  const isTeacher = req.user.role === 'teacher';
  const enrollment = db.get('enrollments')
    .find({ userId: req.user.id, courseId: course.id, status: 'paid' })
    .value();
  const hasAccess = isTeacher || !!enrollment;

  const allLessons = db.get('lessons').filter({ courseId: course.id })
    .sortBy('order').value();

  const lessons = allLessons.map(l => {
    if (hasAccess || l.freePreview) return l;
    // Not paid and not a preview lesson: hide the actual content fields.
    return { id: l.id, title: l.title, type: l.type, order: l.order, locked: true };
  });

  res.json({ course, hasAccess, lessons });
});

module.exports = router;

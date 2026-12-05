const express = require('express');
const { v4: uuid } = require('uuid');
const { db } = require('../db');
const { requireAuth, requireTeacher } = require('../auth');

const router = express.Router();

// Public: list all courses (no lesson content, just the sales info)
router.get('/', (req, res) => {
  const courses = db.get('courses').value();
  res.json({ courses });
});

// Public: one course's sales page info
router.get('/:id', (req, res) => {
  const course = db.get('courses').find({ id: req.params.id }).value();
  if (!course) return res.status(404).json({ error: 'Course not found.' });
  const lessonCount = db.get('lessons').filter({ courseId: course.id }).size().value();
  const freePreview = db.get('lessons').filter({ courseId: course.id, freePreview: true }).value();
  res.json({ course, lessonCount, freePreview });
});

// Teacher: create a course
router.post('/', requireAuth, requireTeacher, (req, res) => {
  const { title, description, price, currency, level, coverImage } = req.body || {};
  if (!title || !price) return res.status(400).json({ error: 'Title and price are required.' });
  const course = {
    id: uuid(), title, description: description || '', price: Number(price),
    currency: currency || 'USD',
    level: level || 'A-Level', coverImage: coverImage || '/img/course-cover.svg'
  };
  db.get('courses').push(course).write();
  res.status(201).json({ course });
});

// Teacher: update a course
router.put('/:id', requireAuth, requireTeacher, (req, res) => {
  const course = db.get('courses').find({ id: req.params.id });
  if (!course.value()) return res.status(404).json({ error: 'Course not found.' });
  course.assign(req.body || {}).write();
  res.json({ course: course.value() });
});

// Teacher: delete a course (and its lessons)
router.delete('/:id', requireAuth, requireTeacher, (req, res) => {
  db.get('courses').remove({ id: req.params.id }).write();
  db.get('lessons').remove({ courseId: req.params.id }).write();
  res.json({ ok: true });
});

// Teacher: add a lesson to a course
// type is 'video' (embedded/linked video), 'live' (scheduled live session),
// or 'document' (a written lesson/worksheet, rendered inline as content,
// optionally with a downloadable PDF attached via pdfUrl).
router.post('/:id/lessons', requireAuth, requireTeacher, (req, res) => {
  const course = db.get('courses').find({ id: req.params.id }).value();
  if (!course) return res.status(404).json({ error: 'Course not found.' });
  const { title, type, videoUrl, liveLink, liveTime, content, pdfUrl, freePreview, order } = req.body || {};
  if (!title || !type) return res.status(400).json({ error: 'Lesson title and type are required.' });
  const lesson = {
    id: uuid(), courseId: course.id, title, type,
    videoUrl: videoUrl || '', liveLink: liveLink || '', liveTime: liveTime || '',
    content: content || '', pdfUrl: pdfUrl || '',
    freePreview: !!freePreview,
    order: order || (db.get('lessons').filter({ courseId: course.id }).size().value() + 1)
  };
  db.get('lessons').push(lesson).write();
  res.status(201).json({ lesson });
});

// Teacher: edit a lesson
router.put('/lessons/:lessonId', requireAuth, requireTeacher, (req, res) => {
  const lesson = db.get('lessons').find({ id: req.params.lessonId });
  if (!lesson.value()) return res.status(404).json({ error: 'Lesson not found.' });
  lesson.assign(req.body || {}).write();
  res.json({ lesson: lesson.value() });
});

// Teacher: delete a lesson
router.delete('/lessons/:lessonId', requireAuth, requireTeacher, (req, res) => {
  db.get('lessons').remove({ id: req.params.lessonId }).write();
  res.json({ ok: true });
});

module.exports = router;

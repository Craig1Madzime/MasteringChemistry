// Simple file-based JSON database (lowdb). Good enough for a single teacher's
// course site with a modest number of students. If this grows a lot, swap
// this file for a real database (Postgres/MySQL) - the rest of the app only
// talks to the functions exported here, so that's a contained change.

const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const { v4: uuid } = require('uuid');
const { equilibriumCourse, hessLawCourse, examPrepLiveCourse } = require('./seedData');

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const adapter = new FileSync(path.join(dataDir, 'db.json'));
const db = low(adapter);

db.defaults({
  users: [],       // { id, name, email, passwordHash, role: 'student'|'teacher' }
  courses: [],      // { id, title, description, price, currency, coverImage, level }
  lessons: [],      // { id, courseId, title, type: 'video'|'live', videoUrl, liveLink, liveTime, order, freePreview }
  enrollments: [],  // { id, userId, courseId, status: 'pending'|'paid', createdAt }
  payments: []      // { id, enrollmentId, reference, amount, currency, status, createdAt }
}).write();

function seedAdminAndSampleCourse() {
  if (db.get('users').size().value() === 0) {
    const adminId = uuid();
    db.get('users').push({
      id: adminId,
      name: process.env.ADMIN_NAME || 'Teacher Admin',
      email: (process.env.ADMIN_EMAIL || 'teacher@example.com').toLowerCase(),
      passwordHash: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'change-me-now', 10),
      role: 'teacher'
    }).write();
    console.log(`Seeded teacher account: ${process.env.ADMIN_EMAIL || 'teacher@example.com'}`);
  }

  if (db.get('courses').size().value() === 0) {
    [equilibriumCourse(), hessLawCourse(), examPrepLiveCourse()].forEach(({ course, lessons }) => {
      const courseId = uuid();
      db.get('courses').push(Object.assign({ id: courseId }, course)).write();
      db.get('lessons').push(...lessons.map(l => Object.assign({
        id: uuid(), courseId, videoUrl: '', liveLink: '', liveTime: '', content: '', pdfUrl: '', freePreview: false
      }, l))).write();
    });
    console.log('Seeded 3 real courses: Equilibrium Mastery, Hess\'s Law Workshop, Exam-Prep Live Group.');
  }
}

module.exports = { db, seedAdminAndSampleCourse };

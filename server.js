require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const { seedAdminAndSampleCourse } = require('./src/db');
const authRoutes = require('./src/routes/auth');
const courseRoutes = require('./src/routes/courses');
const lessonRoutes = require('./src/routes/lessons');
const paymentRoutes = require('./src/routes/payments');

seedAdminAndSampleCourse();

const app = express();

app.use(express.json());
app.use(cors());

app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/payments', paymentRoutes);

app.use(express.static(path.join(__dirname, 'public')));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`A-Level Chemistry Mastery platform running on http://localhost:${PORT}`);
});

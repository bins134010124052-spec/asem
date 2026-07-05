const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const { body, validationResult } = require('express-validator');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
const coursesFilePath = path.join(__dirname, '..', 'data', 'courses.json');

async function readCourses() {
  const data = await fs.readFile(coursesFilePath, 'utf8');
  return JSON.parse(data);
}

async function writeCourses(courses) {
  await fs.writeFile(coursesFilePath, JSON.stringify(courses, null, 2));
}

function parsePriceFilter(query) {
  const priceFilter = {};
  if (query.price && query.price.gte) {
    priceFilter.gte = Number(query.price.gte);
  }
  return priceFilter;
}

router.get('/', async (req, res) => {
  const courses = await readCourses();
  const { limit } = req.query;
  let filteredCourses = courses;

  if (req.query.price && req.query.price.gte) {
    filteredCourses = filteredCourses.filter((course) => course.price >= Number(req.query.price.gte));
  }

  if (limit) {
    filteredCourses = filteredCourses.slice(0, Number(limit));
  }

  res.json(filteredCourses);
});

router.get('/:id', async (req, res) => {
  const courses = await readCourses();
  const course = courses.find((item) => item.id === Number(req.params.id));
  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }
  res.json(course);
});

router.post('/', protect, authorize('user', 'admin'), [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('price').isNumeric().withMessage('Price must be numeric'),
  body('instructor').notEmpty().withMessage('Instructor is required'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const courses = await readCourses();
  const newCourse = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description,
    price: Number(req.body.price),
    instructor: req.body.instructor,
  };

  courses.push(newCourse);
  await writeCourses(courses);
  res.status(201).json(newCourse);
});

router.put('/:id', protect, authorize('user', 'admin'), [
  body('title').optional().notEmpty(),
  body('description').optional().notEmpty(),
  body('price').optional().isNumeric(),
  body('instructor').optional().notEmpty(),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const courses = await readCourses();
  const courseIndex = courses.findIndex((item) => item.id === Number(req.params.id));
  if (courseIndex === -1) {
    return res.status(404).json({ message: 'Course not found' });
  }

  courses[courseIndex] = { ...courses[courseIndex], ...req.body };
  await writeCourses(courses);
  res.json(courses[courseIndex]);
});

router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  const courses = await readCourses();
  const courseIndex = courses.findIndex((item) => item.id === Number(req.params.id));
  if (courseIndex === -1) {
    return res.status(404).json({ message: 'Course not found' });
  }

  courses.splice(courseIndex, 1);
  await writeCourses(courses);
  res.json({ message: 'Course deleted' });
});

module.exports = router;

const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../database');
const authMiddleware = require('../middleware/auth');
const { assignGrade, calculateStatistics, getGradeDistribution, getPassFailSummary } = require('../utils/gradeCalculator');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// Get all students for logged-in user
router.get('/', (req, res) => {
  try {
    const students = db.prepare('SELECT * FROM students WHERE user_id = ? ORDER BY created_at DESC').all(req.userId);
    res.json({ students });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// Get single student
router.get('/:id', (req, res) => {
  try {
    const student = db.prepare('SELECT * FROM students WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ student });
  } catch (error) {
    console.error('Error fetching student:', error);
    res.status(500).json({ error: 'Failed to fetch student' });
  }
});

// Add new student
router.post('/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('marks').isFloat({ min: 0, max: 100 }).withMessage('Marks must be between 0 and 100')
  ],
  (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, marks } = req.body;
      const grade = assignGrade(marks);

      const result = db.prepare('INSERT INTO students (name, marks, grade, user_id) VALUES (?, ?, ?, ?)').run(
        name,
        marks,
        grade,
        req.userId
      );

      const student = db.prepare('SELECT * FROM students WHERE id = ?').get(result.lastInsertRowid);
      res.status(201).json({ message: 'Student added successfully', student });
    } catch (error) {
      console.error('Error adding student:', error);
      res.status(500).json({ error: 'Failed to add student' });
    }
  }
);

// Update student
router.put('/:id',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('marks').isFloat({ min: 0, max: 100 }).withMessage('Marks must be between 0 and 100')
  ],
  (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, marks } = req.body;
      const grade = assignGrade(marks);

      const result = db.prepare('UPDATE students SET name = ?, marks = ?, grade = ? WHERE id = ? AND user_id = ?').run(
        name,
        marks,
        grade,
        req.params.id,
        req.userId
      );

      if (result.changes === 0) {
        return res.status(404).json({ error: 'Student not found' });
      }

      const student = db.prepare('SELECT * FROM students WHERE id = ?').get(req.params.id);
      res.json({ message: 'Student updated successfully', student });
    } catch (error) {
      console.error('Error updating student:', error);
      res.status(500).json({ error: 'Failed to update student' });
    }
  }
);

// Delete student
router.delete('/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM students WHERE id = ? AND user_id = ?').run(req.params.id, req.userId);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    console.error('Error deleting student:', error);
    res.status(500).json({ error: 'Failed to delete student' });
  }
});

// Get statistics
router.get('/analytics/statistics', (req, res) => {
  try {
    const students = db.prepare('SELECT * FROM students WHERE user_id = ?').all(req.userId);
    const statistics = calculateStatistics(students);
    const gradeDistribution = getGradeDistribution(students);
    const passFailSummary = getPassFailSummary(students);

    res.json({
      statistics,
      gradeDistribution,
      passFailSummary
    });
  } catch (error) {
    console.error('Error calculating statistics:', error);
    res.status(500).json({ error: 'Failed to calculate statistics' });
  }
});

// Batch import students
router.post('/batch',
  [
    body('students').isArray({ min: 1 }).withMessage('Students array is required'),
    body('students.*.name').trim().notEmpty().withMessage('Each student must have a name'),
    body('students.*.marks').isFloat({ min: 0, max: 100 }).withMessage('Marks must be between 0 and 100')
  ],
  (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { students } = req.body;
      const insertStmt = db.prepare('INSERT INTO students (name, marks, grade, user_id) VALUES (?, ?, ?, ?)');
      
      const insertMany = db.transaction((studentsData) => {
        for (const student of studentsData) {
          const grade = assignGrade(student.marks);
          insertStmt.run(student.name, student.marks, grade, req.userId);
        }
      });

      insertMany(students);

      res.status(201).json({ message: `${students.length} students imported successfully` });
    } catch (error) {
      console.error('Error importing students:', error);
      res.status(500).json({ error: 'Failed to import students' });
    }
  }
);

module.exports = router;

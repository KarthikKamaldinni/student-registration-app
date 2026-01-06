const express = require('express');
const router = express.Router();
const { getCourses, enrollCourse, getMyCourses } = require('../controllers/courseController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getCourses);
router.post('/enroll', protect, enrollCourse);
router.get('/my-courses', protect, getMyCourses);

module.exports = router;

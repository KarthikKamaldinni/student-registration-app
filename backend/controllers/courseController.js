const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

// @desc    Get all courses
// @route   GET /api/courses
// @access  Private
const getCourses = async (req, res) => {
    const courses = await Course.find({});
    res.json(courses);
};

// @desc    Enroll in a course
// @route   POST /api/courses/enroll
// @access  Private
const enrollCourse = async (req, res) => {
    const { courseId } = req.body;

    const course = await Course.findById(courseId);

    if (!course) {
        return res.status(404).json({ message: 'Course not found' });
    }

    const alreadyEnrolled = await Enrollment.findOne({
        student: req.user._id,
        course: courseId
    });

    if (alreadyEnrolled) {
        return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    const enrollment = await Enrollment.create({
        student: req.user._id,
        course: courseId,
        studentName: req.user.name,
        studentEmail: req.user.email,
        courseTitle: course.title,
        courseCode: course.code
    });

    res.status(201).json(enrollment);
};

// @desc    Get my enrolled courses
// @route   GET /api/courses/my-courses
// @access  Private
const getMyCourses = async (req, res) => {
    const enrollments = await Enrollment.find({ student: req.user._id }).populate('course');
    res.json(enrollments);
};

module.exports = { getCourses, enrollCourse, getMyCourses };

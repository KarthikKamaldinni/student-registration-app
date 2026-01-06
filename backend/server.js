const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const courseRoutes = require('./routes/courseRoutes');
const Course = require('./models/Course'); // Import Course for seeding

dotenv.config();

connectDB();

// Seed Courses if empty
const seedCourses = async () => {
    const count = await Course.countDocuments();
    if (count === 0) {
        const courses = [
            { title: 'Web Development Bootcamp', code: 'WEB101', description: 'Learn HTML, CSS, JS, Node.', credits: 4 },
            { title: 'Data Structures & Algo', code: 'CS201', description: 'Master algorithms in Java.', credits: 3 },
            { title: 'Database Systems', code: 'DB301', description: 'SQL and NoSQL deep dive.', credits: 3 },
            { title: 'Machine Learning Basics', code: 'AI101', description: 'Intro to Python and ML.', credits: 4 }
        ];
        await Course.insertMany(courses);
        console.log('Sample courses seeded!');
    }
};
seedCourses();

const app = express();

app.use(express.json());
app.use(cors());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/courses', courseRoutes);

// Serve Static Files (Frontend)
const publicPath = path.join(__dirname, '../public');
app.use(express.static(publicPath));

// For any other route, serve index.html (optional, good for SPAs, but we have specific HTML files)
// If we want to strictly serve pages:
app.get('/', (req, res) => {
    res.sendFile(path.join(publicPath, 'index.html'));
});

// Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running on port ${PORT}`));

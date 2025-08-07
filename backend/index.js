const express = require('express');
const app = express();
const port = 4000;


app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');

app.use('/auth', authRoutes);
app.use('/profile', profileRoutes);


app.get('/', (req, res) => {
    res.send('backend!');
});

// Test Profile route
app.get('/profile', async (req, res) => {
    const email = req.query.email;
    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }
    res.json({ message: 'Profile fetched successfully', email });
});

// Start the server
app.listen(port,'0.0.0.0' ,() => {
    console.log(`Server is running on http://localhost:${port}`);
});


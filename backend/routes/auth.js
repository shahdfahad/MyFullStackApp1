const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
require('dotenv').config();

const prisma = new PrismaClient();

// Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }
    try {
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return res.json({ message: 'Login successful', token });

    } catch (error) {
        console.error("Login Error:", error);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// Signup
router.post('/signup', async (req, res) => {
    console.log('Received signup request:', req.body);
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'Email already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: { name, email, password: hashedPassword }
        });

        return res.status(201).json({
            message: 'User registered successfully',
            user: { id: user.id, name: user.name, email: user.email }
        });
    } catch (error) {
        console.error("Signup Error:", error);
        return res.status(500).json({ error: error.message });
    }
});

// Request password reset token
router.post('/request-reset', async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    try {
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return res.status(400).json({ error: 'No account found with that email' });
        }

        const token = crypto.randomBytes(32).toString('hex');
        const expiresAt = new Date(Date.now() + 3600000); // expires in an hour

        await prisma.forgotpassword.create({
            data: { token, userId: user.id, expiresAt }
        });

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        async function sendEmail() {
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: email,
                subject: 'Password Reset Request',
                text: `You requested a password reset.\n\nYour reset token is:\n\n${token}\n\nPlease use this token to reset your password. This token expires in 1 hour.`
            });
        }


        await sendEmail();

        return res.json({ message: 'Password reset token sent to your email' });

    } catch (error) {
        console.error("Request Reset Error:", error);
        return res.status(500).json({ error: 'Failed to process request' });
    }
});

// Reset password
router.post('/reset-password', async (req, res) => {
    const token = req.body.token || req.query.token;
    console.log("Received token", token);

    const { password } = req.body;
    console.log("Received password", password);

    if (!token || !password) {
        return res.status(400).json({ error: 'Token and password are required' });
    }

    try {
        const reset = await prisma.forgotpassword.findUnique({ where: { token } });
        console.log("Reset record has been found", reset);
        if (!reset || reset.expiresAt < new Date()) {
            return res.status(400).json({ error: 'Invalid or expired token' });
        }
        console.log('Reset token valid for userId:', reset.userId);

        const hashedPassword = await bcrypt.hash(password, 10);
console.log('Updating user ID type:', typeof reset.userId);
console.log('Password type:', typeof hashedPassword);
        await prisma.user.update({
            where: { id: Number(reset.userId) },
            data: { password: hashedPassword }
        });
        console.log('Password updated in database');


        await prisma.forgotpassword.delete({ where: { token } });
        console.log('Reset token deleted');

        return res.status(200).json({ message: 'Password successfully reset' });

    } catch (error) {
        console.error("Reset Password Error:", error);
        return res.status(500).json({ error: 'Internal server error' });
    }
});


module.exports = router;

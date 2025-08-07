const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const jwt = require('jsonwebtoken');
const prisma = new PrismaClient(); 

router.delete('/delete-account', async (req, res) => {
      console.log("Delete account route hit");
    const authHeader = req.headers.authorization;
      console.log("Authorization header:", authHeader);
    if (!authHeader) {
        return res.status(401).json({ message: 'Missing Token' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        //delete user from database 
        await prisma.user.delete({
            where: { id: decoded.userId }
        });
        return res.status(200).json({ message: 'Account Deleted' });
    } catch (error) {
        console.error("Delete Account Error:", error);
        return res.status(500).json({ message: 'Failed to delete account' });
    }
});
router.get('/profile', async (req, res) => {
    const authheader = req.headers.authorization;
    if (!authheader) {
        return res.status(401).json({ message: 'Missing Token' });
    }
    const token = authheader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const prisma = new PrismaClient();
        const user = await prisma.user.findUnique({
            where: { id: decoded.userId },
            select: { id: true, name: true, email: true, TimeCreated: true }
        });
        console.log('Fetched user:', user);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({
            id: user.id,
            name: user.name,
            email: user.email,
            joinedDate: user.TimeCreated

        });
    } catch (error) {
        console.error("Profile Fetch Error:", error);
        res.status(400).json({ message: 'Invalid Token' });

    }
});
module.exports = router;
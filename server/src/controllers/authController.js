//login for employee and admin

import User from '../modals/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

//POST /api/auth/login
export const login = async (req, res) => {
    try {
        const { email, password, role_type } = req.body;

        if (!email || !password) return res.status(400).json({ error: 'All fields are required' });

        const user = await User.findOne({ email });

        if (!user) return res.status(401).json({ error: 'User not found' });

        if (role_type === 'admin' && user.role !== 'ADMIN') {
            return res.status(403).json({ error: 'Not authorized as admin' });
        }

        if (role_type === 'employee' && user.role !== 'EMPLOYEE') {
            return res.status(403).json({ error: 'Not authorized as employee' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid password' });
        }

        const payload = {
            userId: user._id.toString(),
            role: user.role,
            email: user.email,
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.status(200).json({ token, user: payload });
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

//GET /api/auth/session
export const session = async (req, res) => {
    const session = req.session;
    return res.json({ user: session });
};

//Change passowrd for employee and admin
//POST /api/auth/change-password
export const changePassword = async (req, res) => {
    try {
        const session = req.session;
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) return res.status(400).json({ error: 'All fields are required' });

        const user = await User.findById(session.userId);

        if (!user) return res.status(404).json({ error: 'User not found' });

        const isMatch = await bcrypt.compare(currentPassword, user.password);

        if (!isMatch) return res.status(401).json({ error: 'Invalid current password' });

        user.password = await bcrypt.hash(newPassword, 10);

        await user.save();

        return res.status(200).json({ message: 'Password changed successfully' });
    } catch (error) {
        console.error('Error during password change:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

import 'dotenv/config';
import connectDB from './config/db.js';
import User from './models/User.js';
import bcrypt from 'bcrypt';

const temporaryPassword = 'admin123';

const registerAdmin = async () => {
    try {
        const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
        if (!ADMIN_EMAIL) {
            console.error('Missing ADMIN_EMAIL env variable');
            process.exit(1);
        }
        await connectDB();
        const existingAdmin = await User.findOne({ email: ADMIN_EMAIL });
        if (existingAdmin) {
            console.log('User already exists as role: ', existingAdmin.role);
            process.exit(0);
        }
        const hashedPassword = await bcrypt.hash(temporaryPassword, 10);
        const admin = await User.create({
            email: ADMIN_EMAIL,
            password: hashedPassword,
            role: 'ADMIN',
        });

        console.log('Admin user created!');
        console.log('\nEmail: ', admin.email);
        console.log('Password: ', temporaryPassword);
        console.log('\nchange the password after login.');

        process.exit(0);
    } catch (error) {
        console.error('Error in seeding:', error);
        process.exit(1);
    }
};

registerAdmin();

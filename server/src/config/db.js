import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => console.log('Database connected!'));
        await mongoose.connect(process.env.MONGODB_URI);
    } catch (error) {
        console.error('Fail to connect to database: ', error.message);
        process.exit(1);
    }
};

export default connectDB;

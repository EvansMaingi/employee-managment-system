import bcrypt from 'bcrypt';
import User from './models/User.js';
import connectToDatabase from './db/db.js';

const userRegister = async () => {
    try {
        await connectToDatabase();
        const hashPassword = await bcrypt.hash("admin" ,10 )
        
        const newUser = new User({
            // Add user properties here
            name: 'Admin',
            email: 'admin@gmail.com',
            password: hashPassword,
            role: 'admin'
        });
        
        await newUser.save();
        console.log('User created successfully:', newUser);
        
    } catch (error) {
        console.error('Error seeding user data:', error);
    }
};

// Call the function to execute it
userRegister();
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Location from './models/Location.js';

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/campus_compass');

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Location.deleteMany();

    // Create Admin User
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('harsh@123', salt);
    
    await User.create({
      name: 'Campus Admin',
      email: 'harsh@gmail.com',
      password: hashedPassword, // Direct insert hash to bypass pre-save if doing bulk, but here we just create 
      role: 'Admin'
    });

    // Create Student User
    const hashedStudent = await bcrypt.hash('student123', salt);
    await User.create({
      name: 'John Student',
      email: 'john@university.edu',
      password: hashedStudent,
      role: 'Student'
    });

    // Sample Locations (Covering all categories)
    await Location.insertMany([
      {
        name: 'Main Library',
        description: 'The central library with access to over 100k books and journals.',
        category: 'Library',
        coordinates: { lat: 45, lng: 50 },
        status: 'Open',
        openingHours: '8:00 AM - 10:00 PM'
      },
      {
        name: 'Academic Block A',
        description: 'Main lecture halls for Computer Science and Engineering.',
        category: 'Academic Block',
        coordinates: { lat: 30, lng: 40 },
        status: 'Open',
        openingHours: '9:00 AM - 5:00 PM'
      },
      {
        name: 'Boys Hostel 1',
        description: 'Accommodation for first-year male students.',
        category: 'Hostel',
        coordinates: { lat: 70, lng: 20 },
        status: 'Open'
      },
      {
        name: 'Central Cafeteria',
        description: 'Multi-cuisine food court.',
        category: 'Cafeteria',
        coordinates: { lat: 50, lng: 60 },
        status: 'Open',
        openingHours: '7:00 AM - 9:00 PM'
      },
      {
        name: 'Physics Laboratory',
        description: 'Advanced physics and electronics lab.',
        category: 'Laboratory',
        coordinates: { lat: 20, lng: 30 },
        status: 'Open'
      },
      {
        name: 'Main Sports Complex',
        description: 'Indoor stadium, basketball court, and gym.',
        category: 'Sports Complex',
        coordinates: { lat: 80, lng: 80 },
        status: 'Open',
        openingHours: '6:00 AM - 8:00 PM'
      },
      {
        name: 'Visitor Parking',
        description: 'Safe parking space for guests and visitors.',
        category: 'Parking',
        coordinates: { lat: 10, lng: 10 },
        status: 'Open'
      },
      {
        name: 'Campus Hospital',
        description: '24/7 medical room and emergency services.',
        category: 'Medical',
        coordinates: { lat: 60, lng: 70 },
        status: 'Open'
      },
      {
        name: 'Admin Block',
        description: 'Registrar office, fees department, and HR.',
        category: 'Administration',
        coordinates: { lat: 40, lng: 30 },
        status: 'Open',
        openingHours: '10:00 AM - 4:00 PM'
      },
      {
        name: 'Main Gate (Gate 1)',
        description: 'Primary entrance and security check.',
        category: 'Gate',
        coordinates: { lat: 5, lng: 50 },
        status: 'Open',
        openingHours: '24/7'
      }
    ]);

    console.log('Database Seeded Successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

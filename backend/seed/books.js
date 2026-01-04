const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Book = require('../models/Book');

// Sample books data
const books = [
  {
    title: 'JavaScript: The Good Parts',
    author: 'Douglas Crockford',
    category: 'Programming',
    publishedYear: 2008,
    availableCopies: 4
  },
  {
    title: 'Eloquent JavaScript',
    author: 'Marijn Haverbeke',
    category: 'Programming',
    publishedYear: 2018,
    availableCopies: 6
  },
  {
    title: 'Node.js Design Patterns',
    author: 'Mario Casciaro',
    category: 'Backend',
    publishedYear: 2020,
    availableCopies: 3
  },
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Software Engineering',
    publishedYear: 2008,
    availableCopies: 5
  }
];

const seedBooks = async () => {
  try {
    console.log('MONGO_URI =', process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI);

    // Clear existing books
    await Book.deleteMany();

    // Insert new books
    await Book.insertMany(books);

    console.log('✅ Books seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedBooks();

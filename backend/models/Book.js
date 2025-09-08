const mongoose = require('mongoose');
const { BOOK_STATUS } = require('../utils/constants');

const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide a title'],
            trim: true,
            maxlength: [200, 'Title cannot be more than 200 characters'],
        },
        author: {
            type: String,
            required: [true, 'Please provide an author'],
            trim: true,
            maxlength: [100, 'Author name cannot be more than 100 characters'],
        },
        isbn: {
            type: String,
            required: [true, 'Please provide an ISBN'],
            unique: true,
            trim: true,
        },
        publishedYear: {
            type: Number,
            required: [true, 'Please provide a published year'],
            min: [1000, 'Published year must be at least 1000'],
            max: [new Date().getFullYear(), 'Published year cannot be in the future'],
        },
        genre: {
            type: String,
            trim: true,
            maxlength: [50, 'Genre cannot be more than 50 characters'],
        },
        description: {
            type: String,
            maxlength: [1000, 'Description cannot be more than 1000 characters'],
        },
        coverImage: {
            type: String,
            default: '',
        },
        status: {
            type: String,
            enum: Object.values(BOOK_STATUS),
            default: BOOK_STATUS.AVAILABLE,
        },
        totalCopies: {
            type: Number,
            required: true,
            default: 1,
            min: 1,
        },
        availableCopies: {
            type: Number,
            required: true,
            default: 1,
            min: 0,
        },
        borrowedBy: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        }],
    },
    {
        timestamps: true,
    }
);

// Update available copies when total copies changes
bookSchema.pre('save', function (next) {
    if (this.isModified('totalCopies') && !this.isModified('availableCopies')) {
        const diff = this.totalCopies - this.availableCopies;
        this.availableCopies = Math.max(0, this.totalCopies - diff);
    }
    next();
});

module.exports = mongoose.model('Book', bookSchema);
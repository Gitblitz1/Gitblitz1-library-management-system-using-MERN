const mongoose = require('mongoose');
const { BORROW_RECORD_STATUS, BORROW_DURATION_DAYS } = require('../utils/constants');

const borrowRecordSchema = new mongoose.Schema(
    {
        book: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Book',
            required: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        borrowDate: {
            type: Date,
            default: Date.now,
        },
        dueDate: {
            type: Date,
            default: function () {
                const dueDate = new Date();
                dueDate.setDate(dueDate.getDate() + BORROW_DURATION_DAYS);
                return dueDate;
            },
        },
        returnDate: {
            type: Date,
        },
        status: {
            type: String,
            enum: Object.values(BORROW_RECORD_STATUS),
            default: BORROW_RECORD_STATUS.ACTIVE,
        },
        fineAmount: {
            type: Number,
            default: 0,
            min: 0,
        },
    },
    {
        timestamps: true,
    }
);

// Index for efficient queries
borrowRecordSchema.index({ book: 1, user: 1, status: 1 });
borrowRecordSchema.index({ dueDate: 1, status: 1 });

// Virtual for checking if record is overdue
borrowRecordSchema.virtual('isOverdue').get(function () {
    return this.status === BORROW_RECORD_STATUS.ACTIVE &&
        this.dueDate < new Date();
});

// Method to calculate fine
borrowRecordSchema.methods.calculateFine = function () {
    if (this.returnDate && this.returnDate > this.dueDate) {
        const daysLate = Math.ceil((this.returnDate - this.dueDate) / (1000 * 60 * 60 * 24));
        return daysLate * 1; // $1 per day late
    }
    return 0;
};

module.exports = mongoose.model('BorrowRecord', borrowRecordSchema);
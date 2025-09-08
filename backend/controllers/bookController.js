const asyncHandler = require('../utils/asyncHandler');
const Book = require('../models/Book');
const BorrowRecord = require('../models/BorrowRecord');
const { BOOK_STATUS, BORROW_RECORD_STATUS, MAX_BOOKS_BORROWED } = require('../utils/constants');

/**
 * @swagger
 * components:
 *   schemas:
 *     Book:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         title:
 *           type: string
 *         author:
 *           type: string
 *         isbn:
 *           type: string
 *         publishedYear:
 *           type: integer
 *         genre:
 *           type: string
 *         description:
 *           type: string
 *         coverImage:
 *           type: string
 *         status:
 *           type: string
 *           enum: [available, borrowed]
 *         totalCopies:
 *           type: integer
 *         availableCopies:
 *           type: integer
 *         borrowedBy:
 *           type: array
 *           items:
 *             type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Get all books with optional filtering and pagination
 *     tags: [Books]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Number of items per page
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         description: Filter by title
 *       - in: query
 *         name: author
 *         schema:
 *           type: string
 *         description: Filter by author
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [available, borrowed]
 *         description: Filter by status
 *     responses:
 *       200:
 *         description: List of books
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 count:
 *                   type: integer
 *                 pagination:
 *                   type: object
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Book'
 */
const getBooks = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;

    // Build filter object
    const filter = {};
    if (req.query.title) {
        filter.title = { $regex: req.query.title, $options: 'i' };
    }
    if (req.query.author) {
        filter.author = { $regex: req.query.author, $options: 'i' };
    }
    if (req.query.status) {
        filter.status = req.query.status;
    }
    if (req.query.genre) {
        filter.genre = { $regex: req.query.genre, $options: 'i' };
    }

    const total = await Book.countDocuments(filter);
    const books = await Book.find(filter)
        .sort({ createdAt: -1 })
        .skip(startIndex)
        .limit(limit);

    // Pagination result
    const pagination = {};
    if (startIndex + limit < total) {
        pagination.next = {
            page: page + 1,
            limit,
        };
    }
    if (startIndex > 0) {
        pagination.prev = {
            page: page - 1,
            limit,
        };
    }

    res.json({
        success: true,
        count: books.length,
        pagination,
        data: books,
    });
});

/**
 * @swagger
 * /api/books/{id}:
 *   get:
 *     summary: Get a single book by ID
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Book ID
 *     responses:
 *       200:
 *         description: Book details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       404:
 *         description: Book not found
 */
const getBook = asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id);

    if (!book) {
        res.status(404);
        throw new Error('Book not found');
    }

    res.json({
        success: true,
        data: book,
    });
});

/**
 * @swagger
 * /api/books:
 *   post:
 *     summary: Create a new book (Admin only)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - author
 *               - isbn
 *               - publishedYear
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               isbn:
 *                 type: string
 *               publishedYear:
 *                 type: integer
 *               genre:
 *                 type: string
 *               description:
 *                 type: string
 *               totalCopies:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Book created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Not authorized
 */
const createBook = asyncHandler(async (req, res) => {
    const book = await Book.create(req.body);

    res.status(201).json({
        success: true,
        data: book,
    });
});

/**
 * @swagger
 * /api/books/{id}:
 *   put:
 *     summary: Update a book (Admin only)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Book ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               isbn:
 *                 type: string
 *               publishedYear:
 *                 type: integer
 *               genre:
 *                 type: string
 *               description:
 *                 type: string
 *               totalCopies:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Book updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Book not found
 */
const updateBook = asyncHandler(async (req, res) => {
    let book = await Book.findById(req.params.id);

    if (!book) {
        res.status(404);
        throw new Error('Book not found');
    }

    book = await Book.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });

    res.json({
        success: true,
        data: book,
    });
});

/**
 * @swagger
 * /api/books/{id}:
 *   delete:
 *     summary: Delete a book (Admin only)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Book ID
 *     responses:
 *       200:
 *         description: Book deleted successfully
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Book not found
 */
const deleteBook = asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id);

    if (!book) {
        res.status(404);
        throw new Error('Book not found');
    }

    // Check if book is currently borrowed
    const activeBorrows = await BorrowRecord.countDocuments({
        book: req.params.id,
        status: BORROW_RECORD_STATUS.ACTIVE,
    });

    if (activeBorrows > 0) {
        res.status(400);
        throw new Error('Cannot delete book that is currently borrowed');
    }

    await Book.findByIdAndDelete(req.params.id);

    res.json({
        success: true,
        data: {},
    });
});

/**
 * @swagger
 * /api/books/{id}/borrow:
 *   post:
 *     summary: Borrow a book (Member only)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Book ID
 *     responses:
 *       200:
 *         description: Book borrowed successfully
 *       400:
 *         description: Cannot borrow book
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Book not found
 */
const borrowBook = asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id);

    if (!book) {
        res.status(404);
        throw new Error('Book not found');
    }

    // Check if book is available
    if (book.availableCopies < 1) {
        res.status(400);
        throw new Error('No available copies of this book');
    }

    // Check if user has reached borrowing limit
    const userBorrowedCount = await BorrowRecord.countDocuments({
        user: req.user._id,
        status: BORROW_RECORD_STATUS.ACTIVE,
    });

    if (userBorrowedCount >= MAX_BOOKS_BORROWED) {
        res.status(400);
        throw new Error(`You can only borrow up to ${MAX_BOOKS_BORROWED} books at a time`);
    }

    // Check if user already borrowed this book
    const existingBorrow = await BorrowRecord.findOne({
        book: req.params.id,
        user: req.user._id,
        status: BORROW_RECORD_STATUS.ACTIVE,
    });

    if (existingBorrow) {
        res.status(400);
        throw new Error('You have already borrowed this book');
    }

    // Create borrow record
    const borrowRecord = await BorrowRecord.create({
        book: req.params.id,
        user: req.user._id,
    });

    // Update book availability
    book.availableCopies -= 1;
    if (book.availableCopies === 0) {
        book.status = BOOK_STATUS.BORROWED;
    }
    await book.save();

    // Update user's borrowed books
    await req.user.updateOne({
        $addToSet: { borrowedBooks: req.params.id },
    });

    res.json({
        success: true,
        data: borrowRecord,
        message: 'Book borrowed successfully',
    });
});

/**
 * @swagger
 * /api/books/{id}/return:
 *   post:
 *     summary: Return a borrowed book (Member only)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Book ID
 *     responses:
 *       200:
 *         description: Book returned successfully
 *       400:
 *         description: Cannot return book
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Book not found or not borrowed by user
 */
const returnBook = asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id);

    if (!book) {
        res.status(404);
        throw new Error('Book not found');
    }

    // Find active borrow record
    const borrowRecord = await BorrowRecord.findOne({
        book: req.params.id,
        user: req.user._id,
        status: BORROW_RECORD_STATUS.ACTIVE,
    });

    if (!borrowRecord) {
        res.status(404);
        throw new Error('You have not borrowed this book');
    }

    // Update borrow record
    borrowRecord.returnDate = new Date();
    borrowRecord.status = BORROW_RECORD_STATUS.RETURNED;
    borrowRecord.fineAmount = borrowRecord.calculateFine();
    await borrowRecord.save();

    // Update book availability
    book.availableCopies += 1;
    if (book.availableCopies > 0) {
        book.status = BOOK_STATUS.AVAILABLE;
    }
    await book.save();

    // Update user's borrowed books
    await req.user.updateOne({
        $pull: { borrowedBooks: req.params.id },
    });

    res.json({
        success: true,
        data: borrowRecord,
        message: 'Book returned successfully',
    });
});

module.exports = {
    getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook,
    borrowBook,
    returnBook,
};
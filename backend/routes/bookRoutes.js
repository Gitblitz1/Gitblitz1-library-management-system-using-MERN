const express = require('express');
const {
    getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook,
    borrowBook,
    returnBook,
} = require('../controllers/bookController');
const { protect, admin, member } = require('../middleware/authMiddleware');
const {
    bookValidation,
    borrowValidation,
} = require('../utils/validationSchemas');
const { handleValidationErrors } = require('../middleware/validationMiddleware');

const router = express.Router();

router.get('/', getBooks);
router.get('/:id', getBook);

router.post(
    '/',
    protect,
    admin,
    bookValidation,
    handleValidationErrors,
    createBook
);

router.put(
    '/:id',
    protect,
    admin,
    bookValidation,
    handleValidationErrors,
    updateBook
);

router.delete('/:id', protect, admin, deleteBook);

router.post('/:id/borrow', protect, member, borrowBook);
router.post('/:id/return', protect, member, returnBook);

module.exports = router;
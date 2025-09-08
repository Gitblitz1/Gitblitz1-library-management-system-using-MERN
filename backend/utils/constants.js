const USER_ROLES = {
    ADMIN: 'admin',
    MEMBER: 'member',
};

const BOOK_STATUS = {
    AVAILABLE: 'available',
    BORROWED: 'borrowed',
};

const BORROW_RECORD_STATUS = {
    ACTIVE: 'active',
    RETURNED: 'returned',
    OVERDUE: 'overdue',
};

const MAX_BOOKS_BORROWED = 5;
const BORROW_DURATION_DAYS = 14;

module.exports = {
    USER_ROLES,
    BOOK_STATUS,
    BORROW_RECORD_STATUS,
    MAX_BOOKS_BORROWED,
    BORROW_DURATION_DAYS,
};
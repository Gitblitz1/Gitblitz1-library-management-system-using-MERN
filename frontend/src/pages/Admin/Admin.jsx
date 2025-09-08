import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { bookService } from '../services/bookService'
import { userService } from '../services/userService'
import { formatDate } from '../utils/helpers'
import { USER_ROLES, BOOK_STATUS } from '../utils/constants'
import BookList from '../components/BookList'
import Modal from '../components/Modal'
import BookForm from '../components/BookForm'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'

const Admin = () => {
    const [books, setBooks] = useState([])
    const [users, setUsers] = useState([])
    const [stats, setStats] = useState({
        totalBooks: 0,
        totalUsers: 0,
        availableBooks: 0,
        borrowedBooks: 0,
    })
    const [loading, setLoading] = useState(true)
    const [showAddBookModal, setShowAddBookModal] = useState(false)
    const [editingBook, setEditingBook] = useState(null)

    useEffect(() => {
        fetchAdminData()
    }, [])

    const fetchAdminData = async () => {
        try {
            setLoading(true)
            const [booksResponse, usersResponse] = await Promise.all([
                bookService.getBooks(),
                userService.getUsers(),
            ])

            setBooks(booksResponse.data)
            setUsers(usersResponse.data)

            // Calculate stats
            const totalBooks = booksResponse.data.length
            const availableBooks = booksResponse.data.filter(
                book => book.status === BOOK_STATUS.AVAILABLE
            ).length
            const borrowedBooks = totalBooks - availableBooks
            const totalUsers = usersResponse.data.length

            setStats({
                totalBooks,
                totalUsers,
                availableBooks,
                borrowedBooks,
            })
        } catch (error) {
            toast.error('Failed to fetch admin data')
        } finally {
            setLoading(false)
        }
    }

    const handleAddBook = async (bookData) => {
        try {
            await bookService.createBook(bookData)
            toast.success('Book added successfully!')
            setShowAddBookModal(false)
            fetchAdminData()
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to add book')
        }
    }

    const handleEditBook = async (bookData) => {
        try {
            await bookService.updateBook(editingBook._id, bookData)
            toast.success('Book updated successfully!')
            setEditingBook(null)
            fetchAdminData()
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to update book')
        }
    }

    const handleDeleteBook = async (bookId) => {
        if (!window.confirm('Are you sure you want to delete this book?')) {
            return
        }

        try {
            await bookService.deleteBook(bookId)
            toast.success('Book deleted successfully!')
            fetchAdminData()
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to delete book')
        }
    }

    const handleDeleteUser = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user?')) {
            return
        }

        try {
            await userService.deleteUser(userId)
            toast.success('User deleted successfully!')
            fetchAdminData()
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to delete user')
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-64">
                <LoadingSpinner size="large" />
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
                    <p className="text-gray-600 dark:text-gray-400">Manage books and users</p>
                </div>
                <button
                    onClick={() => setShowAddBookModal(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors"
                >
                    Add New Book
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mr-4">
                            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Books</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalBooks}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-4">
                            <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Users</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalUsers}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mr-4">
                            <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Available Books</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.availableBooks}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mr-4">
                            <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Borrowed Books</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.borrowedBooks}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Books Section */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Books Management</h2>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                            {books.length} books total
                        </span>
                    </div>

                    <BookList
                        books={books.slice(0, 5)}
                        loading={loading}
                        showActions={false}
                    />

                    <div className="mt-6 flex justify-between items-center">
                        <Link to="/books" className="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
                            View all books →
                        </Link>
                        <button
                            onClick={() => setShowAddBookModal(true)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                        >
                            Add Book
                        </button>
                    </div>
                </div>

                {/* Users Section */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Users Management</h2>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                            {users.length} users total
                        </span>
                    </div>

                    {users.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                            No users found.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {users.slice(0, 5).map((user) => (
                                <div key={user._id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                    <div>
                                        <h3 className="font-medium text-gray-900 dark:text-white">
                                            {user.name}
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {user.email}
                                        </p>
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${user.role === USER_ROLES.ADMIN
                                                ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                                                : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                                            }`}>
                                            {user.role}
                                        </span>
                                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                                            Joined: {formatDate(user.createdAt)}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => handleDeleteUser(user._id)}
                                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Add Book Modal */}
            <Modal
                isOpen={showAddBookModal}
                onClose={() => setShowAddBookModal(false)}
                title="Add New Book"
                size="large"
            >
                <BookForm
                    onSubmit={handleAddBook}
                    loading={loading}
                />
            </Modal>

            {/* Edit Book Modal */}
            <Modal
                isOpen={!!editingBook}
                onClose={() => setEditingBook(null)}
                title="Edit Book"
                size="large"
            >
                {editingBook && (
                    <BookForm
                        onSubmit={handleEditBook}
                        initialData={editingBook}
                        loading={loading}
                    />
                )}
            </Modal>
        </div>
    )
}

export default Admin
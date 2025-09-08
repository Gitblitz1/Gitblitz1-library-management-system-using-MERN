import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { bookService } from '../services/bookService'
import { userService } from '../services/userService'
import { formatDate, isOverdue, calculateDaysLeft } from '../utils/helpers'
import { BOOK_STATUS, BORROW_RECORD_STATUS } from '../utils/constants'
import BookList from '../components/BookList'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'

const Dashboard = () => {
    const { user } = useAuth()
    const [userBooks, setUserBooks] = useState([])
    const [borrowHistory, setBorrowHistory] = useState([])
    const [stats, setStats] = useState({
        totalBorrowed: 0,
        activeBorrows: 0,
        overdueBooks: 0,
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchUserData()
    }, [])

    const fetchUserData = async () => {
        try {
            setLoading(true)
            const [profileResponse, booksResponse] = await Promise.all([
                userService.getUserProfile(),
                bookService.getBooks({ limit: 6 }),
            ])

            setBorrowHistory(profileResponse.data.borrowHistory || [])

            // Calculate stats
            const activeBorrows = borrowHistory.filter(
                record => record.status === BORROW_RECORD_STATUS.ACTIVE
            )
            const overdueBooks = activeBorrows.filter(record => isOverdue(record.dueDate))

            setStats({
                totalBorrowed: borrowHistory.length,
                activeBorrows: activeBorrows.length,
                overdueBooks: overdueBooks.length,
            })

            setUserBooks(booksResponse.data || [])
        } catch (error) {
            toast.error('Failed to fetch dashboard data')
        } finally {
            setLoading(false)
        }
    }

    const handleBorrow = async (bookId) => {
        try {
            await bookService.borrowBook(bookId)
            toast.success('Book borrowed successfully!')
            fetchUserData() // Refresh data
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to borrow book')
        }
    }

    const handleReturn = async (bookId) => {
        try {
            await bookService.returnBook(bookId)
            toast.success('Book returned successfully!')
            fetchUserData() // Refresh data
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to return book')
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
            {/* Welcome Section */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Welcome back, {user?.name}!
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Here's what's happening with your library account today.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mr-4">
                            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Borrowed</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalBorrowed}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-4">
                            <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Borrows</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.activeBorrows}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mr-4">
                            <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Overdue Books</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.overdueBooks}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Borrows */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
                        <Link to="/books" className="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 text-sm">
                            View all books →
                        </Link>
                    </div>

                    {borrowHistory.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                            No borrowing history yet.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {borrowHistory.slice(0, 5).map((record) => (
                                <div key={record._id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                                    <div>
                                        <h3 className="font-medium text-gray-900 dark:text-white">
                                            {record.book?.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {formatDate(record.borrowDate)} - {formatDate(record.dueDate)}
                                        </p>
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${record.status === BORROW_RECORD_STATUS.ACTIVE
                                                ? isOverdue(record.dueDate)
                                                    ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                                    : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                                            }`}>
                                            {record.status === BORROW_RECORD_STATUS.ACTIVE
                                                ? isOverdue(record.dueDate)
                                                    ? `Overdue (${calculateDaysLeft(record.dueDate)} days)`
                                                    : `Due in ${calculateDaysLeft(record.dueDate)} days`
                                                : 'Returned'
                                            }
                                        </span>
                                    </div>
                                    {record.status === BORROW_RECORD_STATUS.ACTIVE && (
                                        <button
                                            onClick={() => handleReturn(record.book._id)}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors"
                                        >
                                            Return
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Recommended Books */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recommended Books</h2>
                        <Link to="/books" className="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 text-sm">
                            Browse all →
                        </Link>
                    </div>

                    <BookList
                        books={userBooks}
                        loading={loading}
                        onBorrow={handleBorrow}
                        onReturn={handleReturn}
                        showActions={true}
                    />
                </div>
            </div>
        </div>
    )
}

export default Dashboard
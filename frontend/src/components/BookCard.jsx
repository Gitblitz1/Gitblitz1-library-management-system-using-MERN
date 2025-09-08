import { Link } from 'react-router-dom'
import { BOOK_STATUS } from '../utils/constants'
import { truncateText } from '../utils/helpers'

const BookCard = ({ book, onBorrow, onReturn, showActions = true }) => {
    const canBorrow = book.status === BOOK_STATUS.AVAILABLE && book.availableCopies > 0
    const canReturn = book.status === BOOK_STATUS.BORROWED

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
            <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            {book.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-1">
                            by {book.author}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-500">
                            ISBN: {book.isbn}
                        </p>
                    </div>

                    {book.coverImage && (
                        <img
                            src={book.coverImage}
                            alt={book.title}
                            className="w-16 h-24 object-cover rounded ml-4"
                        />
                    )}
                </div>

                <div className="mb-4">
                    <p className="text-gray-700 dark:text-gray-300 text-sm mb-2">
                        {truncateText(book.description, 100)}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-3">
                        {book.genre && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                {book.genre}
                            </span>
                        )}
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                            {book.publishedYear}
                        </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${book.status === BOOK_STATUS.AVAILABLE
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                            }`}>
                            {book.status}
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">
                            {book.availableCopies} of {book.totalCopies} available
                        </span>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <Link
                        to={`/books/${book._id}`}
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
                    >
                        View Details
                    </Link>

                    {showActions && (
                        <div className="flex space-x-2">
                            {canBorrow && onBorrow && (
                                <button
                                    onClick={() => onBorrow(book._id)}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors"
                                >
                                    Borrow
                                </button>
                            )}

                            {canReturn && onReturn && (
                                <button
                                    onClick={() => onReturn(book._id)}
                                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors"
                                >
                                    Return
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default BookCard
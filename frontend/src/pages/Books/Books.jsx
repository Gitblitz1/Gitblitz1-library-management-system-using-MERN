import { useState, useEffect } from 'react'
import { useBooks } from '../hooks/useBooks'
import { useAuth } from '../context/AuthContext'
import { USER_ROLES } from '../utils/constants'
import BookList from '../components/BookList'
import BookFilters from '../components/BookFilters'
import SearchBar from '../components/SearchBar'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'

const Books = () => {
    const { user } = useAuth()
    const {
        books,
        loading,
        pagination,
        params,
        updateParams,
        refetch,
    } = useBooks()

    const [searchQuery, setSearchQuery] = useState('')
    const [filters, setFilters] = useState({})

    const handleSearch = (query) => {
        setSearchQuery(query)
        updateParams({ title: query, page: 1 })
    }

    const handleFilter = (newFilters) => {
        setFilters(newFilters)
        updateParams({ ...newFilters, page: 1 })
    }

    const handleBorrow = async (bookId) => {
        try {
            // This would be implemented with bookService.borrowBook
            toast.success('Book borrowed successfully!')
            refetch()
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to borrow book')
        }
    }

    const handleReturn = async (bookId) => {
        try {
            // This would be implemented with bookService.returnBook
            toast.success('Book returned successfully!')
            refetch()
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to return book')
        }
    }

    const canBorrowReturn = user?.role === USER_ROLES.MEMBER

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Book Collection</h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Browse our collection of {books.length} books
                    </p>
                </div>

                <div className="w-full sm:w-64">
                    <SearchBar
                        onSearch={handleSearch}
                        placeholder="Search books..."
                    />
                </div>
            </div>

            {/* Filters */}
            <BookFilters onFilter={handleFilter} />

            {/* Books Grid */}
            <BookList
                books={books}
                loading={loading}
                onBorrow={canBorrowReturn ? handleBorrow : undefined}
                onReturn={canBorrowReturn ? handleReturn : undefined}
                showActions={canBorrowReturn}
            />

            {/* Pagination */}
            {pagination && (pagination.next || pagination.prev) && (
                <div className="flex justify-center items-center space-x-4 mt-8">
                    <button
                        onClick={() => updateParams({ page: pagination.prev.page })}
                        disabled={!pagination.prev}
                        className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Previous
                    </button>

                    <span className="text-gray-600 dark:text-gray-400">
                        Page {params.page || 1}
                    </span>

                    <button
                        onClick={() => updateParams({ page: pagination.next.page })}
                        disabled={!pagination.next}
                        className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    )
}

export default Books
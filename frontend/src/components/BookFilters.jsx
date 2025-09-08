import { useState } from 'react'
import { BOOK_STATUS, BOOK_GENRES } from '../utils/constants'

const BookFilters = ({ onFilter, initialFilters = {} }) => {
    const [filters, setFilters] = useState({
        title: initialFilters.title || '',
        author: initialFilters.author || '',
        genre: initialFilters.genre || '',
        status: initialFilters.status || '',
        ...initialFilters,
    })

    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value }
        setFilters(newFilters)
        onFilter(newFilters)
    }

    const clearFilters = () => {
        const emptyFilters = {
            title: '',
            author: '',
            genre: '',
            status: '',
        }
        setFilters(emptyFilters)
        onFilter(emptyFilters)
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Title
                    </label>
                    <input
                        type="text"
                        id="title"
                        value={filters.title}
                        onChange={(e) => handleFilterChange('title', e.target.value)}
                        placeholder="Search by title"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                </div>

                <div>
                    <label htmlFor="author" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Author
                    </label>
                    <input
                        type="text"
                        id="author"
                        value={filters.author}
                        onChange={(e) => handleFilterChange('author', e.target.value)}
                        placeholder="Search by author"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                </div>

                <div>
                    <label htmlFor="genre" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Genre
                    </label>
                    <select
                        id="genre"
                        value={filters.genre}
                        onChange={(e) => handleFilterChange('genre', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    >
                        <option value="">All Genres</option>
                        {BOOK_GENRES.map((genre) => (
                            <option key={genre} value={genre}>
                                {genre}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Status
                    </label>
                    <select
                        id="status"
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    >
                        <option value="">All Status</option>
                        {Object.values(BOOK_STATUS).map((status) => (
                            <option key={status} value={status}>
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="flex justify-end mt-4">
                <button
                    onClick={clearFilters}
                    className="px-4 py-2 text-sm text-gray-600 bg-gray-200 hover:bg-gray-300 rounded-md transition-colors dark:text-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500"
                >
                    Clear Filters
                </button>
            </div>
        </div>
    )
}

export default BookFilters
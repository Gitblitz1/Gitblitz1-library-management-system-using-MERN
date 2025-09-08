import { useState } from 'react'
import { useDebounce } from '../hooks/useDebounce'

const SearchBar = ({ onSearch, placeholder = "Search...", className = "" }) => {
    const [query, setQuery] = useState('')
    const debouncedQuery = useDebounce(query, 500)

    const handleChange = (e) => {
        setQuery(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onSearch(query)
    }

    // Optionally trigger search on debounced query change
    // useEffect(() => {
    //   onSearch(debouncedQuery)
    // }, [debouncedQuery, onSearch])

    return (
        <form onSubmit={handleSubmit} className={`relative ${className}`}>
            <div className="relative">
                <input
                    type="text"
                    value={query}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
            </div>
        </form>
    )
}

export default SearchBar
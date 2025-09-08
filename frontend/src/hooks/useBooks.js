import { useState, useEffect } from 'react'
import { bookService } from '../services/bookService'
import toast from 'react-hot-toast'

export const useBooks = (initialParams = {}) => {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [pagination, setPagination] = useState({})
    const [params, setParams] = useState(initialParams)

    const fetchBooks = async (customParams = {}) => {
        try {
            setLoading(true)
            setError(null)
            const mergedParams = { ...params, ...customParams }
            const response = await bookService.getBooks(mergedParams)
            setBooks(response.data)
            setPagination(response.pagination || {})
            setParams(mergedParams)
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to fetch books')
            toast.error(err.response?.data?.error || 'Failed to fetch books')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchBooks()
    }, [])

    const refetch = () => {
        fetchBooks()
    }

    const updateParams = (newParams) => {
        setParams(prev => ({ ...prev, ...newParams }))
        fetchBooks(newParams)
    }

    return {
        books,
        loading,
        error,
        pagination,
        params,
        refetch,
        updateParams,
        setBooks,
    }
}
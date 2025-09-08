import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { BOOK_GENRES } from '../utils/constants'
import { validateISBN, validateYear } from '../utils/validators'

const BookForm = ({ onSubmit, initialData = {}, loading = false }) => {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
    } = useForm({
        defaultValues: initialData,
    })

    const watchedTotalCopies = watch('totalCopies', initialData.totalCopies || 1)

    const handleFormSubmit = async (data) => {
        setIsSubmitting(true)
        try {
            await onSubmit(data)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Title *
                    </label>
                    <input
                        type="text"
                        id="title"
                        {...register('title', { required: 'Title is required' })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        placeholder="Enter book title"
                    />
                    {errors.title && (
                        <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="author" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Author *
                    </label>
                    <input
                        type="text"
                        id="author"
                        {...register('author', { required: 'Author is required' })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        placeholder="Enter author name"
                    />
                    {errors.author && (
                        <p className="mt-1 text-sm text-red-600">{errors.author.message}</p>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="isbn" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        ISBN *
                    </label>
                    <input
                        type="text"
                        id="isbn"
                        {...register('isbn', {
                            required: 'ISBN is required',
                            validate: (value) => validateISBN(value) || 'Please enter a valid ISBN',
                        })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        placeholder="Enter ISBN"
                    />
                    {errors.isbn && (
                        <p className="mt-1 text-sm text-red-600">{errors.isbn.message}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="publishedYear" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Published Year *
                    </label>
                    <input
                        type="number"
                        id="publishedYear"
                        {...register('publishedYear', {
                            required: 'Published year is required',
                            validate: (value) => validateYear(value) || 'Please enter a valid year',
                            valueAsNumber: true,
                        })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        placeholder="Enter published year"
                    />
                    {errors.publishedYear && (
                        <p className="mt-1 text-sm text-red-600">{errors.publishedYear.message}</p>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="genre" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Genre
                    </label>
                    <select
                        id="genre"
                        {...register('genre')}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    >
                        <option value="">Select genre</option>
                        {BOOK_GENRES.map((genre) => (
                            <option key={genre} value={genre}>
                                {genre}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="totalCopies" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Total Copies *
                    </label>
                    <input
                        type="number"
                        id="totalCopies"
                        {...register('totalCopies', {
                            required: 'Total copies is required',
                            min: { value: 1, message: 'Must have at least 1 copy' },
                            valueAsNumber: true,
                        })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        placeholder="Enter total copies"
                    />
                    {errors.totalCopies && (
                        <p className="mt-1 text-sm text-red-600">{errors.totalCopies.message}</p>
                    )}
                </div>
            </div>

            <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                </label>
                <textarea
                    id="description"
                    rows={4}
                    {...register('description')}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Enter book description"
                />
            </div>

            <div>
                <label htmlFor="coverImage" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Cover Image URL
                </label>
                <input
                    type="url"
                    id="coverImage"
                    {...register('coverImage')}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Enter cover image URL"
                />
            </div>

            <div className="flex justify-end space-x-4">
                <button
                    type="button"
                    className="px-4 py-2 text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-md transition-colors dark:text-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500"
                    onClick={() => window.history.back()}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isSubmitting || loading}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {isSubmitting ? 'Saving...' : initialData._id ? 'Update Book' : 'Add Book'}
                </button>
            </div>
        </form>
    )
}

export default BookForm
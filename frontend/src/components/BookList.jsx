import BookCard from './BookCard'
import LoadingSpinner from './LoadingSpinner'

const BookList = ({ books, loading, onBorrow, onReturn, showActions = true }) => {
    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <LoadingSpinner size="large" />
            </div>
        )
    }

    if (books.length === 0) {
        return (
            <div className="text-center py-12">
                <div className="text-gray-500 dark:text-gray-400 text-lg">
                    No books found
                </div>
                <p className="text-gray-400 dark:text-gray-500 mt-2">
                    Try adjusting your search criteria or check back later.
                </p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => (
                <BookCard
                    key={book._id}
                    book={book}
                    onBorrow={onBorrow}
                    onReturn={onReturn}
                    showActions={showActions}
                />
            ))}
        </div>
    )
}

export default BookList
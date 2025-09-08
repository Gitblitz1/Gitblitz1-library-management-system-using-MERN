import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { USER_ROLES } from '../utils/constants'

const Home = () => {
    const { isAuthenticated, user } = useAuth()

    return (
        <div className="max-w-4xl mx-auto text-center">
            <div className="mb-12">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                    Welcome to{' '}
                    <span className="text-blue-600 dark:text-blue-400">LibraryMS</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                    Manage your library collection, track borrowings, and provide excellent service to your members.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    {!isAuthenticated ? (
                        <>
                            <Link
                                to="/register"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
                            >
                                Get Started
                            </Link>
                            <Link
                                to="/books"
                                className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-white"
                            >
                                Browse Books
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/books"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
                            >
                                Browse Books
                            </Link>
                            {user?.role === USER_ROLES.ADMIN ? (
                                <Link
                                    to="/admin"
                                    className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-white"
                                >
                                    Admin Dashboard
                                </Link>
                            ) : (
                                <Link
                                    to="/dashboard"
                                    className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-white"
                                >
                                    My Dashboard
                                </Link>
                            )}
                        </>
                    )}
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4 mx-auto">
                        <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Easy Book Management</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                        Add, edit, and manage your book collection with our intuitive interface.
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4 mx-auto">
                        <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Member Management</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                        Track member activities, borrowing history, and manage user accounts.
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4 mx-auto">
                        <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Secure & Reliable</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                        Built with security in mind to protect your data and ensure smooth operations.
                    </p>
                </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-8">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                    Ready to get started?
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Join thousands of libraries that trust our system to manage their collections.
                </p>
                <Link
                    to={isAuthenticated ? "/books" : "/register"}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
                >
                    {isAuthenticated ? "Browse Books" : "Create Account"}
                </Link>
            </div>
        </div>
    )
}

export default Home
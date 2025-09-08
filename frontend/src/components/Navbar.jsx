import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { USER_ROLES } from '../utils/constants'
import LoadingSpinner from "./LoadingSpinner.jsx"

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const { user, isAuthenticated, logout, loading } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/')
        setIsOpen(false)
    }

    const toggleMenu = () => {
        setIsOpen(!isOpen)
    }

    if (loading) {
        return <LoadingSpinner />
    }

    return (
        <nav className="bg-white dark:bg-gray-800 shadow-lg">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    <Link to="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        LibraryMS
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/books" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400">
                            Books
                        </Link>

                        {isAuthenticated ? (
                            <>
                                <Link to="/dashboard" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400">
                                    Dashboard
                                </Link>

                                {user?.role === USER_ROLES.ADMIN && (
                                    <Link to="/admin" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400">
                                        Admin
                                    </Link>
                                )}

                                <div className="relative group">
                                    <button className="flex items-center space-x-2 text-gray-700 dark:text-gray-200">
                                        <span>{user?.name}</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                        <Link to="/profile" className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                                            Profile
                                        </Link>
                                        <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400">
                                    Login
                                </Link>
                                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                                    Register
                                </Link>
                            </div>
                        )}

                        <button onClick={toggleTheme} className="p-2 rounded-md bg-gray-200 dark:bg-gray-700">
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center space-x-4">
                        <button onClick={toggleTheme} className="p-2 rounded-md bg-gray-200 dark:bg-gray-700">
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>

                        <button onClick={toggleMenu} className="p-2 rounded-md bg-gray-200 dark:bg-gray-700">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex flex-col space-y-4">
                            <Link to="/books" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => setIsOpen(false)}>
                                Books
                            </Link>

                            {isAuthenticated ? (
                                <>
                                    <Link to="/dashboard" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => setIsOpen(false)}>
                                        Dashboard
                                    </Link>

                                    {user?.role === USER_ROLES.ADMIN && (
                                        <Link to="/admin" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => setIsOpen(false)}>
                                            Admin
                                        </Link>
                                    )}

                                    <Link to="/profile" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => setIsOpen(false)}>
                                        Profile
                                    </Link>

                                    <button onClick={handleLogout} className="text-left text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400">
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => setIsOpen(false)}>
                                        Login
                                    </Link>
                                    <Link to="/register" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => setIsOpen(false)}>
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}

export default Navbar
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <Link to="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                            LibraryMS
                        </Link>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">
                            Manage your library with ease
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-6">
                        <div>
                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Links</h3>
                            <ul className="space-y-2">
                                <li>
                                    <Link to="/books" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                                        Books
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                                        About
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/contact" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Legal</h3>
                            <ul className="space-y-2">
                                <li>
                                    <Link to="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/terms" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                                        Terms of Service
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center">
                    <p className="text-gray-600 dark:text-gray-400">
                        © {new Date().getFullYear()} Library Management System. All rights reserved.
                    </p>
                </div>
            </div>
        <p className="text-sm opacity-80 mt-2">© 2025 | Made with ❤️ by Asif Jamil Ahmad</p></footer>
    )
}

export default Footer
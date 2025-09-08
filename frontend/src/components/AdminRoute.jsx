import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { USER_ROLES } from '../utils/constants'
import LoadingSpinner from "./LoadingSpinner.jsx"

const AdminRoute = ({ children }) => {
    const { isAuthenticated, user, loading } = useAuth()

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <LoadingSpinner size="large" />
            </div>
        )
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return user?.role === USER_ROLES.ADMIN ? children : <Navigate to="/dashboard" replace />
}

export default AdminRoute
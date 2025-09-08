import api from './api'

export const userService = {
    getUsers: async (params = {}) => {
        const response = await api.get('/users', { params })
        return response.data
    },

    getUser: async (id) => {
        const response = await api.get(`/users/${id}`)
        return response.data
    },

    updateUser: async (id, userData) => {
        const response = await api.put(`/users/${id}`, userData)
        return response.data
    },

    deleteUser: async (id) => {
        const response = await api.delete(`/users/${id}`)
        return response.data
    },

    getUserProfile: async () => {
        const response = await api.get('/users/profile')
        return response.data
    },
}
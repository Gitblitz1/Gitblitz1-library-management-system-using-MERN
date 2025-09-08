export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
}

export const validatePassword = (password) => {
    return password.length >= 6
}

export const validateName = (name) => {
    return name.length >= 2
}

export const validateISBN = (isbn) => {
    // Simple ISBN validation - can be enhanced for specific ISBN formats
    return isbn.length >= 10
}

export const validateYear = (year) => {
    const currentYear = new Date().getFullYear()
    return year >= 1000 && year <= currentYear
}
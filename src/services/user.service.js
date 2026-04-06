// User service — business logic for user management
// This is where user creation, role assignment, etc. live
// YOU will implement this.
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../config/db');
const AppError = require('../utils/AppError');



const registerUser = async (userData) => {
    const { name, email, password } = userData
    const user = await prisma.user.findUnique({ where: { email } })
    if (user) {
        throw new AppError('User already exists', 400)
    }
    const hashedPassword = await bcrypt.hash(password, 12)
    const newUser = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword
        }
    })
    const token = jwt.sign({ id: newUser.id, role: newUser.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })
    const { password: _, ...userWithoutPassword } = newUser;
    return { user: userWithoutPassword, token }
}

const loginUser = async (userData) => {
    const { email, password } = userData
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
        throw new AppError('Invalid email or password', 404)
    }
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
        throw new AppError('Invalid email or password', 401)
    }
    const isActive = user.isActive
    if (!isActive) {
        throw new AppError('User is not active', 403)
    }
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })
    const { password: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token }
}

module.exports = { registerUser, loginUser }
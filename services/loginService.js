const RegistrationData = require('../models/RegistrationData');
const bcrypt = require('bcryptjs');

const loginUser = async (identifier, password) => {
    let user;

    // 1. Identify user by Phone, Email, or Name

    // Check if identifier is a valid phone number (exactly 10 digits)
    if (/^\d{10}$/.test(identifier)) {
        user = await RegistrationData.findOne({ where: { phoneNo: identifier } });
    }
    // Check if identifier is a valid email
    else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)) {
        user = await RegistrationData.findOne({ where: { email: identifier } });
    }
    // Fallback: Check by name (Username) if needed, though requirements say Email/Mobile
    else {
        user = await RegistrationData.findOne({ where: { name: identifier } });
    }

    if (!user) {
        throw new Error('User not found');
    }

    // 2. Compare provided password with stored hashed password
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
        throw new Error('Invalid credentials');
    }

    const { password: _, ...userWithoutPassword } = user.toJSON();
    return userWithoutPassword;
};

module.exports = { loginUser };

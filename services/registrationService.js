const RegistrationData = require('../models/RegistrationData');
const bcrypt           = require('bcryptjs');

const registerUser = async (userData) => {
    const { name, phoneNo, address, age, email, password } = userData;

    const existingEmail = await RegistrationData.findOne({ where: { email } });
    if (existingEmail) {
        throw new Error('Email already registered');
    }

    const existingPhone = await RegistrationData.findOne({ where: { phoneNo } });
    if (existingPhone) {
        throw new Error('Phone number already registered');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await RegistrationData.create({
        name,
        phoneNo,
        address,
        age,
        email,
        password: hashedPassword,
    });

    const { password: _, ...userWithoutPassword } = newUser.toJSON();
    return userWithoutPassword;
};

module.exports = { registerUser };

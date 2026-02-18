const RegistrationData = require('../models/RegistrationData');
const bcrypt           = require('bcryptjs');

const loginUser = async (phoneNo, password) => {

    const user = await RegistrationData.findOne({ where: { phoneNo } });
    if (!user) {
        throw new Error('Phone number not found');
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
        throw new Error('Incorrect password');
    }

    const { password: _, ...userWithoutPassword } = user.toJSON();
    return userWithoutPassword;
};

module.exports = { loginUser };

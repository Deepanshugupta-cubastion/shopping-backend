const registrationService = require('../services/registrationService');

const registerUser = async (req, res) => {
    try {
        const { name, phoneNo, address, age, email, password } = req.body;

        if (!name && !phoneNo && !address && !age && !email && !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required',
            });
        }

        if (!name) {
            return res.status(400).json({
                success: false,
                message: 'Name is required',
            });
        }

        if (!phoneNo) {
            return res.status(400).json({
                success: false,
                message: 'Phone number is required',
            });
        }

        if (!address) {
            return res.status(400).json({
                success: false,
                message: 'Address is required',
            });
        }

        if (!age) {
            return res.status(400).json({
                success: false,
                message: 'Age is required',
            });
        }

        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required',
            });
        }

        if (!password) {
            return res.status(400).json({
                success: false,
                message: 'Password is required',
            });
        }

        if (!/^\d{10}$/.test(phoneNo.toString())) {
            return res.status(400).json({
                success: false,
                message: 'Phone number must be exactly 10 digits',
            });
        }

        if (age < 1 || age > 150) {
            return res.status(400).json({
                success: false,
                message: 'Age must be between 1 and 150',
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Enter a valid email address',
            });
        }

        

        const newUser = await registrationService.registerUser({ name, phoneNo, address, age, email, password });

        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data:    newUser,
        });

    } catch (err) {
        if (err.message === 'Email already registered' ||
            err.message === 'Phone number already registered') {
            return res.status(409).json({ success: false, message: err.message });
        }
        console.error('Register error:', err);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

module.exports = { registerUser };
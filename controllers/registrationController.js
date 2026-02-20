const registrationService = require('../services/registrationService');
const jwt = require('jsonwebtoken');
const CryptoJS = require('crypto-js');
const { ENCRYPTION_KEY } = require('../config/env');

const registerUser = async (req, res) => {
    try {
        let name, phoneNo, address, age, email, password;

        if (req.body.payload) {
            try {
                const bytes = CryptoJS.AES.decrypt(req.body.payload, ENCRYPTION_KEY);
                const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
                ({ name, phoneNo, address, age, email, password } = decryptedData);
            } catch (error) {
                return res.status(400).json({ success: false, message: 'Invalid encrypted payload' });
            }
        } else {
            ({ name, phoneNo, address, age, email, password } = req.body);
        }

        // 1. Validate all required fields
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



        // 2. Register user (hashes password in service/model hook)
        const newUser = await registrationService.registerUser({ name, phoneNo, address, age, email, password });

        // 3. Generate JWT token
        const token = jwt.sign(
            {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                phoneNo: newUser.phoneNo,
                address: newUser.address,
                age: newUser.age
            },
            process.env.JWT_SECRET || 'MyJwtSecretKey567',
            { expiresIn: '1h' }
        );

        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            token: token,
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
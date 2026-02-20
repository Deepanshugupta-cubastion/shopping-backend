const loginService = require('../services/loginService');
const CryptoJS = require('crypto-js');
const jwt = require('jsonwebtoken');
const { JWT_SECRET, ENCRYPTION_KEY } = require('../config/env');

const loginUser = async (req, res) => {
    try {
        let identifier, password;

        
        if (req.body.payload) {
            try {
                const bytes = CryptoJS.AES.decrypt(req.body.payload, ENCRYPTION_KEY);
                const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));

                identifier = decryptedData.identifier;
                password = decryptedData.password;

            } catch (error) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid encrypted payload'
                });
            }
        } else {
            identifier = req.body.identifier;
            password = req.body.password;
        }

        
        if (!identifier || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email/Mobile Number and password are required'
            });
        }

        
        const user = await loginService.loginUser(identifier, password);

       
        const token = jwt.sign(
            {
                id: user.id,
                name: user.name,
                email: user.email,
                phoneNo: user.phoneNo
            },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            token
        });

    } catch (err) {
        if (err.message === 'User not found' ||
            err.message === 'Invalid credentials') {
            return res.status(401).json({
                success: false,
                message: err.message
            });
        }

        console.error('Login error:', err);
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

module.exports = { loginUser };

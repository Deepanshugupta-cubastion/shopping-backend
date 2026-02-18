const loginService = require('../services/loginService');

const loginUser = async (req, res) => {
    try {
        const { phoneNo, password } = req.body;

        if (!phoneNo && !password) {
            return res.status(400).json({
                success: false,
                message: 'Phone number and password are required',
            });
        }

        if (!phoneNo) {
            return res.status(400).json({
                success: false,
                message: 'Phone number is required',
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

       

        const user = await loginService.loginUser(phoneNo, password);

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            data:    user,
        });

    } catch (err) {
        if (err.message === 'Phone number not found' ||
            err.message === 'Incorrect password') {
            return res.status(401).json({ success: false, message: err.message });
        }
        console.error('Login error:', err);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

module.exports = { loginUser };
const authService = require('../services/authService');
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'mini_crm_super_secret_key'; // Real project mein isko .env mein rakhte hain

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await authService.loginUser(email, password);
        
        if (user) {
            // JWT Token Generate karna
            const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '2h' });
            
            // Password remove karke user data bhejna
            delete user.password;
            res.json({ message: 'Login successful', token, user });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
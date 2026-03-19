const db = require('../config/db');

exports.loginUser = async (email, password) => {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);
    return rows[0]; // Agar user mila toh data return hoga, warna undefined
};
const db = require('../config/db');

exports.getAllLeads = async () => {
    const [rows] = await db.query('SELECT * FROM leads');
    return rows;
};

exports.createLead = async (leadData) => {
    const { name, phone, requirement, status } = leadData;
    const [result] = await db.query(
        'INSERT INTO leads (name, phone, requirement, status) VALUES (?, ?, ?, ?)', 
        [name, phone, requirement, status || 'New']
    );
    return result.insertId;
};

exports.updateLeadStatus = async (id, {name, phone, requirement, status}) => {
    // console.log(id,name, phone, requirement, status);
    
    await db.query('UPDATE leads SET name = ?,phone = ?,requirement = ?,status = ? WHERE id = ?', [name, phone, requirement, status, id]);
};

exports.deleteLead = async (id) => {
    await db.query('DELETE FROM leads WHERE id = ?', [id]);
};
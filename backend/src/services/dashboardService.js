const db = require('../config/db');

exports.getDashboardStats = async () => {
    const [totalLeads] = await db.query('SELECT COUNT(*) as count FROM leads');
    const [leadsByStatus] = await db.query('SELECT status, COUNT(*) as count FROM leads GROUP BY status');
    const [totalTasks] = await db.query('SELECT COUNT(*) as count FROM tasks');

    return {
        totalLeads: totalLeads[0].count,
        leadsByStatus: leadsByStatus,
        totalTasks: totalTasks[0].count
    };
};
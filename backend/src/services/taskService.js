const db = require('../config/db');

exports.getAllTasks = async () => {
    const [rows] = await db.query('SELECT * FROM tasks ORDER BY deadline ASC');
    return rows;
};

exports.createTask = async (taskData) => {
    const { title, assigned_user, deadline } = taskData;
    const [result] = await db.query(
        'INSERT INTO tasks (title, assigned_user, deadline) VALUES (?, ?, ?)', 
        [title, assigned_user, deadline]
    );
    return result.insertId;
};

exports.updateTask = async (id, taskData) => {
        const { title, assigned_user, deadline } = taskData;
        const [result] = await db.query(
            'UPDATE tasks SET title = ?, assigned_user = ?, deadline = ? WHERE id = ?',
            [title, assigned_user, deadline, id]
        );
        return result.affectedRows;
    }

exports.deleteTask = async (id) => {
    await db.query('DELETE FROM tasks WHERE id = ?', [id]);
};
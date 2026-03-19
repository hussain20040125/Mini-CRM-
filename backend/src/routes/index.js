const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const dashboardController = require('../controllers/dashboardController');
const leadController = require('../controllers/leadController');
const taskController = require('../controllers/taskController');

// Auth Route
router.post('/login', authController.login);

// Dashboard Route
router.get('/dashboard', dashboardController.getStats);

// Leads Routes
router.get('/leads', leadController.getLeads);
router.post('/leads', leadController.addLead);
router.put('/leads/:id', leadController.updateStatus);
router.delete('/leads/:id', leadController.deleteLead);

// Tasks Routes
router.get('/tasks', taskController.getTasks);
router.post('/tasks', taskController.addTask);
router.put('/tasks/:id', taskController.updateTask);
router.delete('/tasks/:id', taskController.deleteTask);

module.exports = router;
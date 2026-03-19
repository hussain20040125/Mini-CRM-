const leadService = require('../services/leadService');

exports.getLeads = async (req, res) => {
    try {
        const leads = await leadService.getAllLeads();
        res.json(leads);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.addLead = async (req, res) => {
    try {
        const newLeadId = await leadService.createLead(req.body);
        res.status(201).json({ message: 'Lead added', id: newLeadId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateStatus = async (req, res) => {
    try {
        await leadService.updateLeadStatus(req.params.id, req.body);
        res.json({ message: 'Status updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteLead = async (req, res) => {
    try {
        await leadService.deleteLead(req.params.id);
        res.json({ message: 'Lead deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
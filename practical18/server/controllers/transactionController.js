const Transaction = require('../models/Transaction');

// Get all transactions
exports.getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find().sort({ createdAt: -1 });
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Add a new transaction
exports.addTransaction = async (req, res) => {
    try {
        const { text, amount } = req.body;
        const newTransaction = new Transaction({ text, amount });
        const savedTransaction = await newTransaction.save();
        res.status(201).json(savedTransaction);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Delete a transaction
exports.deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);
        if (!transaction) return res.status(404).json({ msg: 'Transaction not found' });
        await transaction.remove();
        res.json({ msg: 'Transaction removed' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

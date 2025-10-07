const VaultItem = require('../models/VaultItem');


// Create a vault item (encrypted blob)
const createItem = async (req, res) => {
try {
const { data } = req.body; // encrypted string from client
if (!data) return res.status(400).json({ message: 'Missing data' });


const item = new VaultItem({ user: req.userId, data });
await item.save();
res.status(201).json(item);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


const getItems = async (req, res) => {
try {
const items = await VaultItem.find({ user: req.userId }).sort({ createdAt: -1 });
res.json(items);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


const updateItem = async (req, res) => {
try {
const { id } = req.params;
const { data } = req.body;
const item = await VaultItem.findOne({ _id: id, user: req.userId });
if (!item) return res.status(404).json({ message: 'Not found' });
item.data = data;
await item.save();
res.json(item);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


const deleteItem = async (req, res) => {
try {
const { id } = req.params;
const item = await VaultItem.findOneAndDelete({ _id: id, user: req.userId });
if (!item) return res.status(404).json({ message: 'Not found' });
res.json({ message: 'Deleted' });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


module.exports = { createItem, getItems, updateItem, deleteItem };
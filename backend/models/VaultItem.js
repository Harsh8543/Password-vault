const mongoose = require('mongoose');


const VaultSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
data: { type: String, required: true }, // encrypted blob (string)
}, { timestamps: true });


module.exports = mongoose.model('VaultItem', VaultSchema);
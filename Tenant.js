
const mongoose = require('mongoose');
const tenantSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  subscriptionPlan: { type: String, enum: ['free', 'pro'], default: 'free' },
  maxNotes: { type: Number, default: 3 }
}, { timestamps: true });
module.exports = mongoose.model('Tenant', tenantSchema);

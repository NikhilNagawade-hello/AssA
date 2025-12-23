const Tenant = require('../models/Tenant');
exports.upgradePlan = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admin only' });
  await Tenant.findByIdAndUpdate(req.user.tenantId._id, { subscriptionPlan: 'pro', maxNotes: null });
  res.json({ msg: 'Upgraded to Pro' });
};

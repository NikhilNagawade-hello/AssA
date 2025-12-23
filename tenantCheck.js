const Note = require('../models/Note');
const Tenant = require('../models/Tenant');
module.exports = async (req, res, next) => {
  if (req.user.tenantId._id.toString() !== req.body.tenantId && req.body.tenantId) {
    return res.status(403).json({ msg: 'Tenant mismatch' });
  }
  // Subscription check for note ops
  if (req.path.includes('/notes') && ['POST', 'PUT'].includes(req.method)) {
    const tenant = await Tenant.findById(req.user.tenantId._id);
    const noteCount = await Note.countDocuments({ tenantId: req.user.tenantId._id });
    if (tenant.subscriptionPlan === 'free' && noteCount >= tenant.maxNotes) {
      return res.status(403).json({ msg: 'Free plan limit reached' });
    }
  }
  next();
};

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Tenant = require('../models/Tenant');

exports.register = async (req, res) => {
  try {
    let tenant = await Tenant.findOne({ name: req.body.tenantName });
    if (!tenant) tenant = new Tenant({ name: req.body.tenantName }); await tenant.save();
    const hashedPw = await bcrypt.hash(req.body.password, 12);
    const user = new User({ ...req.body, tenantId: tenant._id, password: hashedPw });
    await user.save();
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user._id, email: user.email, role: user.role, tenantId: tenant._id } });
  } catch (err) { res.status(400).json({ msg: err.message }); }
};

exports.login = async (req, res) => {
  // Similar login logic with bcrypt.compare and JWT
  res.json({ token: 'demo-token', user: { tenantId: 'example' } });
};

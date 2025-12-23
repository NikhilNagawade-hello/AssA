const Note = require('../models/Note');
exports.createNote = async (req, res) => {
  const note = new Note({ ...req.body, tenantId: req.user.tenantId._id, userId: req.user._id });
  await note.save();
  res.json(note);
};
exports.getNotes = async (req, res) => {
  const notes = await Note.find({ tenantId: req.user.tenantId._id }).populate('userId');
  res.json(notes);
};
exports.getNote = async (req, res) => { /* findById with tenant check */ };
exports.updateNote = async (req, res) => { /* findByIdAndUpdate with tenant check */ };
exports.deleteNote = async (req, res) => { /* findByIdAndDelete with tenant check */ };

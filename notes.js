const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const tenantCheck = require('../middleware/tenantCheck');
const { createNote, getNotes } = require('../controllers/noteController');
router.use(auth, tenantCheck);
router.post('/', createNote);
router.get('/', getNotes);
module.exports = router;

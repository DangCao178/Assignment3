const express = require('express');
const router = express.Router();
const { create, list, remove } = require('../controllers/contactController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', create);
router.get('/', protect, list);
router.delete('/:id', protect, adminOnly, remove);

module.exports = router;

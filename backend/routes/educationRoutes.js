const express = require('express');
const router = express.Router();
const { create, list, update, remove } = require('../controllers/educationController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', protect, adminOnly, create);
router.get('/', list);
router.put('/:id', protect, adminOnly, update);
router.delete('/:id', protect, adminOnly, remove);

module.exports = router;

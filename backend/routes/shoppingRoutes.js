const express = require('express');
const router = express.Router();
const ShoppingItem = require('../models/ShoppingItem');

// CREATE
router.post('/', async (req, res) => {
  try {
    const item = await ShoppingItem.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ
router.get('/', async (req, res) => {
  const items = await ShoppingItem.find();
  res.json(items);
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const updated = await ShoppingItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await ShoppingItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const validate = require('../middleware/validate');
const {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense
} = require('../controllers/expenseController');

router.get('/', getExpenses);
router.get('/:id', getExpenseById);
router.post('/', validate('title', 'amount', 'category'), createExpense);
router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);

module.exports = router;
const { readExpenses, writeExpenses } = require('../utils/fileHelper');

// GET /api/expenses
const getExpenses = (req, res) => {
  let expenses = readExpenses();
  const { category, search } = req.query;

  if (category) {
    expenses = expenses.filter(e => e.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    expenses = expenses.filter(e => 
      e.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json({ success: true, count: expenses.length, data: expenses });
};

// GET /api/expenses/:id
const getExpenseById = (req, res, next) => {
  const expenses = readExpenses();
  const expense = expenses.find(e => e.id === req.params.id);

  if (!expense) {
    const error = new Error('Expense not found');
    error.status = 404;
    return next(error);
  }

  res.json({ success: true, data: expense });
};

// POST /api/expenses
const createExpense = (req, res) => {
  const expenses = readExpenses();
  const { title, amount, category, date } = req.body;

  const newExpense = {
    id: `exp_${Date.now()}`,
    title,
    amount: Number(amount),
    category,
    date: date || new Date().toISOString().split('T')[0]
  };

  expenses.push(newExpense);
  writeExpenses(expenses);

  res.status(201).json({ success: true, data: newExpense });
};

// PUT /api/expenses/:id
const updateExpense = (req, res, next) => {
  const expenses = readExpenses();
  const index = expenses.findIndex(e => e.id === req.params.id);

  if (index === -1) {
    const error = new Error('Expense not found');
    error.status = 404;
    return next(error);
  }

  const { title, amount, category, date } = req.body;

  expenses[index] = {
    ...expenses[index],
    ...(title && { title }),
    ...(amount && { amount: Number(amount) }),
    ...(category && { category }),
    ...(date && { date })
  };

  writeExpenses(expenses);
  res.json({ success: true, data: expenses[index] });
};

// DELETE /api/expenses/:id
const deleteExpense = (req, res, next) => {
  const expenses = readExpenses();
  const index = expenses.findIndex(e => e.id === req.params.id);

  if (index === -1) {
    const error = new Error('Expense not found');
    error.status = 404;
    return next(error);
  }

  const deleted = expenses.splice(index, 1)[0];
  writeExpenses(expenses);

  res.json({ success: true, data: deleted });
};

module.exports = {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense
};
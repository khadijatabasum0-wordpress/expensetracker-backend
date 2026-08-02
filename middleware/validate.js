const validate = (...fields) => (req, res, next) => {
    const missing = fields.filter(f => !req.body[f] && req.body[f] !== false);
    if (missing.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missing.join(', ')}`
      });
    }
    next();
  };
  
  module.exports = validate;
const { validationResult } = require("express-validator");

// Runs after the validation rules (e.g. contactValidationRules).
// If any rule failed, this stops the request here and sends back
// a clear list of what went wrong, instead of letting bad data through.
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }

  next();
};

module.exports = validateRequest;

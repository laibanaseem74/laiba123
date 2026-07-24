// Express recognizes this as an "error-handling middleware" because it takes
// 4 arguments (err, req, res, next). Any error passed to next(err) anywhere
// in the app ends up here, so we only need ONE place that formats error responses.
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Something went wrong on the server",
  });
};

module.exports = errorHandler;

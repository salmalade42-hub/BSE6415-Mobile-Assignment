// Prints every request in the terminal, e.g.  POST /api/notes
function logger(req, res, next) {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
}

module.exports = logger;

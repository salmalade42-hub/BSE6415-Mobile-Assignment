// If anything goes wrong, answer with a JSON message instead of a crash page
function errorHandler(err, req, res, next) {
  console.log("Error:", err.message);
  res.status(err.status || 500).json({ message: err.message });
}

module.exports = errorHandler;

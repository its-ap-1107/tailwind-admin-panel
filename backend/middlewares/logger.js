const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // 👈 VERY important
};

module.exports = logger;

const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const logger = require('./middleware/logger');

// Tải biến môi trường từ file .env

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware cho request JSON và logging
app.use(express.json());
app.use(morgan('dev'));
app.use(logger);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

app.get('/', (req, res) => {
  res.status(200).send('Mini Academy API is running');
});

app.use('/api/courses', require('./routes/courses'));
app.use('/api/auth', require('./routes/auth'));

app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;

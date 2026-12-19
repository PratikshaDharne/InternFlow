// The Express app. It lives in its own file (separate from server.js)
// so the tests can use it without connecting to a real database.
const express = require('express');
const cors = require('cors');
const applicationRoutes = require('./routes/applicationRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());          // allow the React app (another port) to call this API
app.use(express.json());  // read JSON request bodies into req.body

// Health check route
app.get('/', (req, res) => {
  res.send('InternFlow API is running');
});

app.use('/api/applications', applicationRoutes);

// These two must come last
app.use(notFound);      // unknown URL -> 404
app.use(errorHandler);  // any error -> clean JSON response

module.exports = app;

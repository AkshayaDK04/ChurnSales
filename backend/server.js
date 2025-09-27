const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Allow requests from our React app

// --- API ENDPOINTS ---

// 1. Endpoint for Churn Predictions
app.get('/api/churn-predictions', (req, res) => {
  const filePath = path.join(__dirname, 'data', 'churn_predictions.json');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error reading churn data');
    }
    const predictions = JSON.parse(data);
    // Sort by probability and return the top 10
    const top10 = predictions
      .sort((a, b) => b.churnProbability - a.churnProbability)
      .slice(0, 10);
    res.json(top10);
  });
});

// 2. Endpoint for Sales Forecast
app.get('/api/sales-forecast', (req, res) => {
  const filePath = path.join(__dirname, 'data', 'sales_forecast.json');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error reading sales data');
    }
    res.json(JSON.parse(data));
  });
});

// 3. Endpoint for Customer Segments
app.get('/api/customer-segments', (req, res) => {
  const filePath = path.join(__dirname, 'data', 'customer_segments.json');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error reading segments data');
    }
    res.json(JSON.parse(data));
  });
});


// Start the server
app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
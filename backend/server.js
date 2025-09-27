const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());

// ===============================================
// THE MISSING HELPER FUNCTION (ADD THIS PART)
// ===============================================
const readDataFile = (fileName, callback) => {
  const filePath = path.join(__dirname, 'data', fileName);
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, JSON.parse(data));
  });
};
// ===============================================


// --- SALES FORECASTING ENDPOINTS ---
app.get('/api/sales-forecast', (req, res) => {
  readDataFile('sales_forecast.json', (err, data) => {
    if (err) return res.status(500).send('Error reading sales forecast');
    res.json(data);
  });
});

app.get('/api/weekly-trend', (req, res) => {
  readDataFile('historical_weekly_sales.json', (err, data) => {
    if (err) return res.status(500).send('Error reading weekly trend');
    res.json(data);
  });
});

app.get('/api/top-products', (req, res) => {
  readDataFile('top_products_forecast.json', (err, data) => {
    if (err) return res.status(500).send('Error reading product forecast');
    const top10 = data.sort((a, b) => b.forecastedUnits - a.forecastedUnits).slice(0, 10);
    res.json(top10);
  });
});


// --- CHURN & SEGMENTATION ENDPOINTS ---
app.get('/api/churn-predictions', (req, res) => {
  readDataFile('churn_predictions.json', (err, data) => {
    if (err) return res.status(500).send('Error reading churn data');
    const top10 = data.sort((a, b) => b.churnProbability - a.churnProbability).slice(0, 10);
    res.json(top10);
  });
});

app.get('/api/customer-segments', (req, res) => {
  readDataFile('customer_segments.json', (err, data) => {
    if (err) return res.status(500).send('Error reading segments data');
    res.json(data);
  });
});


app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
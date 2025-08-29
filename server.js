const express = require('express');
const path = require('path');
const app = express();

// Get port from environment variable or default to 3000
const PORT = process.env.PORT || 3000;

// Serve static files from the current directory
app.use(express.static(__dirname));

// Route for the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Route for vendor sourcing UI
app.get('/vendor-sourcing', (req, res) => {
    res.sendFile(path.join(__dirname, 'vendor-sourcing-ui.html'));
});

// Route for event management
app.get('/event-management', (req, res) => {
    res.sendFile(path.join(__dirname, 'event-management-flow.html'));
});

// Route for compliance management
app.get('/compliance', (req, res) => {
    res.sendFile(path.join(__dirname, 'compliance-rule-engine.html'));
});

// Route for budget management
app.get('/budget', (req, res) => {
    res.sendFile(path.join(__dirname, 'budget-management-ui.html'));
});

// Route for SLDS documentation
app.get('/slds', (req, res) => {
    res.sendFile(path.join(__dirname, 'slds-rules', 'index.md'));
});

// Catch all handler: send back React app's index.html file for any non-API routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to view the application`);
});

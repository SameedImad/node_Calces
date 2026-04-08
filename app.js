const express = require('express');
const app = express();
const port = 3000;
app.use(express.static('public'));
app.get('/add', (req, res) => {
const a = parseFloat(req.query.a);
const b = parseFloat(req.query.b);
res.send(`Result: ${a + b}`);
});
app.get('/sub', (req, res) => {
const a = parseFloat(req.query.a);
const b = parseFloat(req.query.b);
res.send(`Result: ${a - b}`);
});
app.get('/mul', (req, res) => {
const a = parseFloat(req.query.a);
const b = parseFloat(req.query.b);
res.send(`Result: ${a * b}`);
});
app.get('/div', (req, res) => {
const a = parseFloat(req.query.a);
const b = parseFloat(req.query.b);
if (b === 0) return res.send("Error: Division by zero");
res.send(`Result: ${a / b}`);
});
app.listen(port, () => {
console.log(`Server running at http://localhost:${port}`);
});

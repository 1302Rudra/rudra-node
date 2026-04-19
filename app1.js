const http = require('http');

// Function to add two numbers
function add(a, b) {
  return a + b;
}

// Create server
const server = http.createServer((req, res) => {
  if (req.url.startsWith('/add')) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    
    const a = parseInt(url.searchParams.get('a'));
    const b = parseInt(url.searchParams.get('b'));

    // Handle invalid input
    if (isNaN(a) || isNaN(b)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: "Invalid input" }));
    }

    const result = add(a, b);

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ result }));
  } else {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end("Addition Service Running");
  }
});

// ✅ IMPORTANT FOR AZURE
const port = process.env.PORT || 3000;

// ✅ IMPORTANT FOR AZURE (bind to all interfaces)
server.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
});

// Export for testing (optional)
module.exports = add;
const express = require('express');
const app = express();
const port = 3001;

// Route ปกติ
app.get('/', (req, res) => {
  res.send('Hello from Express! (Root Path)');
});

// Route สำหรับเทสต์ API
app.get('/api/test', (req, res) => {
  res.json({ 
      status: 'success', 
      message: 'API route is working perfectly!' 
  });
});

app.listen(port, () => {
  console.log(`Express app listening on port ${port}`);
});
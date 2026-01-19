const http = require('http');
const app = require("./app");
const server = http.createServer(app);
require('dotenv/config');

var port = process.env.PORT || '3000'
app.listen(port, err => {
  if (err)
      throw err
  console.log('Server listening on port', port)
})
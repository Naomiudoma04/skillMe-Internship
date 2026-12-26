const express = require('express');
const itemRouter = require('./routes/items');
const logger = require('./middleware/logger');

const app = express();
const port = 3000;

app.use(express.json());
app.use(logger);
app.use(itemRouter);

app.listen(port, () => {
  console.log(`Server is running on PORT:${port}`);
});

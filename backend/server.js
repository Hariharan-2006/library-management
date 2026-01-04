const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// connect database
connectDB();

app.use(cors());
app.use(express.json());
app.use('/api/books', require('./routes/bookroutes'));


app.get("/", (req, res) => {
  res.send("Library backend running with MongoDB");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


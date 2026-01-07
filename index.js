const express = require("express")
const bodyParser = require("body-parser")
const fs = require('fs');

const app = express();

app.use(bodyParser.json());

const studentRoutes = require('./routes/Route');
app.use('/students',studentRoutes);

const PORT = 3000;  
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


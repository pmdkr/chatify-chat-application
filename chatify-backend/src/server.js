const express = require('express');
const cors = require('cors');
const jsonwebtoken = require('jsonwebtoken');


const app = express();

const PORT = 3000;




app.use('/', (req, res) => {
    res.json({ message: "server is started" })
})

app.post('/login', (req, res) => {
    res.send({ message: "login api called" })
})

//start the Server
app.listen(PORT, () => {
    console.log(`Server started at ${PORT}`);
})
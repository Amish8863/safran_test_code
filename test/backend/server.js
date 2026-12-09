const express = require('express');
const cors = require("cors");
const app = express()
const port = 3000
const countries = require("../countries.json");


app.use(cors());
app.use(express.json());


app.get('/countries', (req, res) => {
    res.status(200).json(countries)
//   res.send('Hello World!')
})

app.get("/countries/:region", (req, res) => {
    const { region } = req.params;

    const result = countries.filter((country) => country.region?.toLowerCase() === region.toLowerCase())

    res.status(200).json(result)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
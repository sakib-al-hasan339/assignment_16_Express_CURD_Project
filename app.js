let express = require('express');
let api = require('./src/routes/api')
let app = express()

app.use(express.json())

app.use('/api/blogs',api)

//error hendller
app.use((req, res, next) => {
    res.status(404).json({ error: 'Route not found' });
});
//secend rout error hendller
app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message });
});

module.exports = app
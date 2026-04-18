const express = require('express');
require('dotenv').config();
const cors = require('cors');
const connectdb = require('./config/db');
const productRouter = require('./routes/productRoutes');
const app = express();
app.use(cors())

app.use(express.json())

connectdb()

app.use('/api', productRouter)

app.listen(process.env.PORT, () => {
    try {
        console.log(`server runs successfully at ${process.env.PORT}`)
    } catch (error) {
        console.log(`there is an error on server port recheck it`)
    }
})

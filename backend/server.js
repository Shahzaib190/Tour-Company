js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bookingsRouter = require('./routes/bookings');
const contactRouter = require('./routes/contact');


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/bookings', bookingsRouter);
app.use('/api/contact', contactRouter);


app.get('/', (req, res) => res.send({ status: 'ok' }));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
const express = require('express');
const cors = require('cors');
require("dotenv").config();
const { sequelize, connectDB }= require("./db/database");
const app = express();
const PORT = process.env.PORT;
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use('/uploads',express.static('uploads'));


app.get('/', (req, res) => {

  res.send('Hello World ! Welcome to the Home Page');

});


app.get('/api/user', (req, res) => {

  res.send('Contact us at contact@example.com');

});



app.use('/api/user/', require('./routes/userRoute'));

app.use('/api/prod/', require('./routes/mealRoute'));

app.use('/api/admin/', require('./routes/adminRoute'));

const startServer = async () => {
  await connectDB();
  await sequelize.sync( { alter: false} );
  app.listen(PORT, () => {

    console.log(`Server is running on http://localhost:${PORT}`);
    
    });
};
startServer();



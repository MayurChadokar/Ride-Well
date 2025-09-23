const express = require('express');
const connectDB = require('./db/dbConnect');
const userRoutes = require('./routes/user.routes.js');
const riderRoutes = require('./routes/rider.routes.js');
const cors = require('cors');
require('dotenv').config();


const app = express();
const PORT = process.env.PORT || 5000;
connectDB();
app.use(cors());
app.use(express.json());
app.listen(PORT,()=>{   
    console.log(`Server is running on port ${PORT}`);
});
app.get
('/',(req,res)=>{
    res.send('API is running');});
    

app.use('/api/users',userRoutes);
app.use('/api/riders',riderRoutes);


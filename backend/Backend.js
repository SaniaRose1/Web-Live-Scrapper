const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();
const app = express();
const  authRoutes = require('./routes/authRoutes');
const scrapeRoutes = require('./routes/scrapeRoutes');



app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());
app.use("/api/auth",authRoutes);
app.use("/api/scrape",scrapeRoutes);
app.get('/', (req, res) => {
res.send('Hello from Express!')
})
mongoose.connect(process.env.MONGO_URL)
.then(()=>{console.log("Mongodb Connected Succesfully");
    app.listen(process.env.PORT,()=>{console.log(`Server is running on port ${process.env.PORT}`)});
})
.catch(error=> console.error(error.message));





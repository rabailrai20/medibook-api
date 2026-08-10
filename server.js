const dotenv = require("dotenv");
dotenv.config();

const express = require ('express');
const cors = require("cors");
const port = process.env.PORT || 5000
const app= express();
const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes")
const appointmentRoutes = require("./routes/appointmentRoutes")


//setup static folder
app.use(express.json());
app.use(cors());


app.use("/api/auth",authRoutes);
app.use("/api/doctors",doctorRoutes);
app.use("/api/appointments",appointmentRoutes);

app.listen(port,()=> console.log(`Server is running on port ${port}`));


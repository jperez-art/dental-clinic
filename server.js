const express = require("express");
const patientRoutes = require("./routes/patient.routes");
const appointmentRoutes = require("./routes/appointment.routes");
const procedureRoutes = require("./routes/procedure.routes");

const PORT = 5000;
const api = express();

api.use(express.json());

api.use("/patient", patientRoutes);
api.use("/appointment", appointmentRoutes);
api.use("/procedure", procedureRoutes);

api.use(express.static("public"));

api.listen(PORT, () => {
    console.log("Server running in http://localhost:5000");
});
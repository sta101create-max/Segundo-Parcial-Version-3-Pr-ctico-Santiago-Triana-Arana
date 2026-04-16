const express = require("express");

const postulationRoutes = require("./routes/postulation.routes");
const candidateRoutes = require("./routes/candidate.routes");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.static("public"));

app.use("/postulations", postulationRoutes);
app.use("/candidates", candidateRoutes);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:5000`);
});
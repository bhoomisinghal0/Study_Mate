/* building a basics web server (API) using node.js and express*/

const express = require("express"); //imports express-(frame work of node.js to build webpages) packages into my file
const cors = require("cors"); //import cors- Cross origin resource sharing (allow backend- frontend connection)
require("dotenv").config();

const app = express(); //build actuall web app by running express
app.use(cors()); //opening the path way to connect web app from the backeend
app.use(express.json()); //force the system to understamd json data format
app.get("/", (req, res) => {
    res.json({ message: "StudyMate Backend running!" });
}); //tells to create path get on address "/" and take req and give response

const PORT = 5000; //specifying address
app.listen(PORT, () => {
    console.log(`StudyMate server running on http://localhost:${PORT}`);
});
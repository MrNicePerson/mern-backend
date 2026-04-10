import express from "express";
import express_app from "./router/auth_route.js";
import dbConnection from "./utils/db.js";
import cors from "cors";

const app = express();

var corsOptions = {
  origin: "http://localhost:3000",
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  Credential: true,
};

app.use(cors(corsOptions));
// For identifying the json formate data
app.use(express.json());
app.use("/api/auth", express_app);

// Database Connection Called
dbConnection().then(() => {
  console.log("Connected SuccessFully");
});

app.get("/", (req, res) => {
  res.send(" This is outside ");
});

app.listen(4000);

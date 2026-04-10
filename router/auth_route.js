import express from "express";
import {
  home,
  registration, 
  login,
  Contact,
  getUserData,
} from "../controllers/auth_controller.js";
import { GetUserEmailMiddleware } from "../middlewares/auth-middleware.js";

const express_app = express.Router();

express_app.route("/").get(home);

express_app.route("/registration").post(registration);

express_app.route("/login").post(login);

express_app.route("/contact").post(Contact);

express_app.route("/getUserData").get(GetUserEmailMiddleware, getUserData);

export default express_app;

import jwt from "jsonwebtoken";
import RegistraionData from "../models/registration.js";

export const GetUserEmailMiddleware = async (req, res, next) => {
  try {
    const token = req.header("Authorization");
    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized Token From MiddleWare." });
    } else {
      const decodedToken = token.replace("abdullah", "").trim();
      const verifyToken = jwt.verify(decodedToken, process.env.JWT_TOKEN_KEY);

      const userData = await RegistraionData.findOne({
        email: verifyToken.userEmail,
      }).select("-password");

      req.user = userData;
      req.token = decodedToken;
      req.userID = userData._id;

      next();
    }
  } catch (error) {
    res.status(401).json({ message: "Unauthorized" });
  }
};

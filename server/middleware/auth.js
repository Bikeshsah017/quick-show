import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret");

      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
         return res.json({ success: false, message: "Not authorized, user not found" });
      }

      next();
    } catch (error) {
      console.error(error);
      return res.json({ success: false, message: "Not authorized, token failed" });
    }
  } else {
    return res.json({ success: false, message: "Not authorized, no token" });
  }
};

export const protectAdmin = async (req, res, next) => {
  try {
    await protect(req, res, () => {
      if (req.user && req.user.role === "admin") {
        next();
      } else {
        return res.json({ success: false, message: "Not authorized as an admin" });
      }
    });
  } catch (error) {
    return res.json({ success: false, message: "Not authorized" });
  }
};

import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config({ path: "../.env" });

/**
 * checkToken middleware
 * @param {Array} allowedRoles - Array of roles allowed to access the route
 * Example: checkToken(["ADMIN"]) or checkToken(["ADMIN", "CUSTOMER"])
 */
const checkToken = (allowedRoles = []) => {
  return (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(403).json({ message: "You are not authorized" });
      }

      const token = authHeader.split(" ")[1]; // Bearer <token>
      if (!token) {
        return res.status(403).json({ message: "You are not authorized" });
      }

      const decoded = jwt.verify(token, process.env.SECRET_KEY);
      req.user = decoded; // attach decoded token (id + role) to request

      // Check if user's role is allowed
      if (allowedRoles.length > 0 && !allowedRoles.includes(decoded.role)) {
        return res.status(403).json({ message: "You are not authorized" });
      }

      next();
    } catch (err) {
      return res.status(403).json({ message: "You are not authorized" });
    }
  };
};

export default checkToken;
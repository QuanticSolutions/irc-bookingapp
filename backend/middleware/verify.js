const jwt = require("jsonwebtoken");

const JWT_SECRET = "bbc7abe730d3192c59f9142be3d947e04c826878de3963ec3898f1355c9ea9a53a0f70e5506a8d17ae92455c5a2edd2ead230c18c4c399ea3e7637bd87fba6e3";

const verifyRole = (roles) => (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(403).json({ error: "Unauthorized" });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (!roles.includes(decoded.role)) return res.status(403).json({ error: "Forbidden" });
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};

module.export = verifyRole;  

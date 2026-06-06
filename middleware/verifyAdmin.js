const verifyAdmin = (req, res, next) => {
  const adminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const userEmail = (req.user?.email || "").trim().toLowerCase();

  if (!adminEmail || userEmail !== adminEmail) {
    return res.status(403).json({ message: "Admin access required" });
  }

  next();
};

export default verifyAdmin;

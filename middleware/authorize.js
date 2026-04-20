const authorize = (module, action) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res
        .status(401)
        .json({ error: "User not authenticated or role not found" });
    }

    const permissions = req.user.role.permissions;

    if (!permissions[module] || !permissions[module][action]) {
      return res
        .status(403)
        .json({ error: "Access denied. Insufficient permissions." });
    }

    next();
  };
};

module.exports = authorize;

const { verifyToken } = require("./auth.middelware");

/**
 * ✅ Chỉ USER thường
 */
const verifyUser = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.role === "user") {
      return next();
    }
    return res.status(403).json("Only user allowed");
  });
};

/**
 * ✅ Chỉ SUPERADMIN
 */
const verifySuperAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.role === "superadmin") {
      return next();
    }
    return res.status(403).json("Only superadmin allowed");
  });
};

/**
 * ✅ User xem chính mình
 * ✅ Superadmin xem bất kỳ user nào
 */
const verifySelfOrSuperAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.role === "superadmin" || req.user.id === req.params.id) {
      return next();
    }
    return res.status(403).json("No permission");
  });
};

module.exports = {
  verifyUser,
  verifySuperAdmin,
  verifySelfOrSuperAdmin,
};

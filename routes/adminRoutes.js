const express = require("express");
const router = express.Router();
const {
  getLoginPage,
  postLogin,
  getDashboard,
  postLogout,
} = require("../controllers/adminController");

const isAdminAuthenticated = (req, res, next) => {
  if (req.session.admin) {
    return next();
  }
  req.flash("error_msg", "Please login to access the admin panel.");
  res.redirect("/admin/login");
};

router.get("/login", getLoginPage);
router.post("/login", postLogin);
router.get("/dashboard", isAdminAuthenticated, getDashboard);
router.post("/logout", isAdminAuthenticated, postLogout);

module.exports = router;

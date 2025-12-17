const express = require("express");
const router = express.Router();

const userCrtl = require("../controllers/user.controller");

router.post("/signup", userCrtl.signup);
router.post("/login",userCrtl.login)

module.exports = router;
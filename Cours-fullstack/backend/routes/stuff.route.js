const express = require("express");
const auth = require("../middleware/auth");
const stuffController = require("../controllers/stuff.controller");
const multer = require("../middleware/multer-config");
const router = express.Router();


router.get("/:id", auth, stuffController.getOneThing);

router.put("/:id", auth, multer, stuffController.modifyThing);

router.delete("/:id", auth, stuffController.deleteThing);

router.get("/" + "", auth, stuffController.getAllThings);

router.post("/", auth, multer, stuffController.createThing);

module.exports = router;

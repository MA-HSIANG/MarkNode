
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
//middleware
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/getMenu", authMiddleware.authenticateJwt,authMiddleware.authorize,authController.getRoutes);
router.get('/permission/:roleId',authMiddleware.authenticateJwt,authMiddleware.verify,authController.getPermission); 
// router.post("/", authController.create);
// router.put("/:id", authController.update);
// router.delete("/:id", authController.delete);

module.exports = router;
const express = require("express");
// const{getallproduct, update, deleteproduct} = require("../Controller/userController");
const{signupUser, signinUser, verifyAdmin} = require("../Controller/userController");

const router = express.Router();

router.post("/signup", signupUser);
router.post("/signin", signinUser);
router.get("/admin-only", verifyAdmin, (req, res) => {
  res.json({ message: "Welcome Admin!" });
});
// router.get("/get", getallproduct);
// router.get("/update/:id", update);
// router.get("/delete/:id", deleteproduct);


module.exports = router;
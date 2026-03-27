import express from "express";
import applications from "../data/applications.js";

const router = express.Router();

router.post("/apply", (req, res) => {
  const application = req.body;

  applications.push(application);

  res.json({
    message: "Application submitted successfully",
    application
  });
});
router.get("/", (req, res) => {
  res.json(applications);
});

export default router;
const express = require("express");
const router = express.Router();

const { createContact } = require("../controllers/contactController");
const contactValidationRules = require("../validators/contactValidator");
const validateRequest = require("../middleware/validateRequest");

// The request flows through these in order, left to right:
// 1. contactValidationRules  -> checks each field
// 2. validateRequest         -> stops here if validation failed
// 3. createContact           -> only runs if everything above passed
router.post("/", contactValidationRules, validateRequest, createContact);

module.exports = router;

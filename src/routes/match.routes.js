const express = require("express");
const router = express.Router();

const { getAshtakootScore } = require("../controllers/match.controller");

router.post("/ashtakoot", getAshtakootScore);

module.exports = router;

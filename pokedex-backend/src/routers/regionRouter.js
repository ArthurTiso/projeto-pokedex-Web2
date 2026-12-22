const express = require("express");
const router = express.Router();
const { zodValidation } = require("../middlewares/zodValidation");
const { regionSchema } = require("../validations/regionValidation");
const regionController = require("../controllers/regionController");

router.post("/", zodValidation(regionSchema), regionController.createRegion);
router.get("/", regionController.getAllRegions);
router.get("/:id", regionController.getRegionById);
router.put("/:id", zodValidation(regionSchema), regionController.updateRegion);
router.delete("/:id", regionController.deleteRegion);

module.exports = router;

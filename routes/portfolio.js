import { Router } from "express";
import { getPortfolio, updateSection } from "../controllers/portfolioController.js";
import verifyToken from "../middleware/verifyToken.js";
import verifyAdmin from "../middleware/verifyAdmin.js";

const router = Router();

const sectionUpdate = (section) => [
  verifyToken,
  verifyAdmin,
  (req, _res, next) => {
    req.params.section = section;
    next();
  },
  updateSection,
];

router.get("/", getPortfolio);
router.put("/banner", ...sectionUpdate("banner"));
router.put("/about", ...sectionUpdate("about"));
router.put("/services", ...sectionUpdate("services"));
router.put("/experience", ...sectionUpdate("experience"));
router.put("/projects", ...sectionUpdate("projects"));
router.put("/contact", ...sectionUpdate("contact"));

export default router;

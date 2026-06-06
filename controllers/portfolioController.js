import Portfolio from "../models/Portfolio.js";

const VALID_SECTIONS = [
  "banner",
  "about",
  "services",
  "experience",
  "projects",
  "contact",
];

export const getPortfolio = async (_req, res) => {
  try {
    let portfolio = await Portfolio.findOne();

    if (!portfolio) {
      portfolio = await Portfolio.create({ updatedAt: new Date() });
    }

    res.json(portfolio.toObject());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSection = async (req, res) => {
  try {
    const { section } = req.params;

    if (!VALID_SECTIONS.includes(section)) {
      return res.status(400).json({ message: "Invalid section" });
    }

    const portfolio = await Portfolio.findOneAndUpdate(
      {},
      {
        [section]: req.body,
        updatedAt: new Date(),
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      }
    );

    res.json(portfolio.toObject());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

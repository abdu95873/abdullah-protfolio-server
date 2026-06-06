import mongoose from "mongoose";

/**
 * Portfolio document — one doc per site.
 * Sections store the dashboard/homepage JSON shape (banner, about, services object, etc.).
 * `strict: false` allows the live frontend fields alongside the documented schema.
 */
const portfolioSchema = new mongoose.Schema(
  {
    banner: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    about: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    services: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    experience: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    projects: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    contact: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    strict: false,
    minimize: false,
  }
);

const Portfolio = mongoose.model("Portfolio", portfolioSchema);

export default Portfolio;

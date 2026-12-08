import { dbConnect } from "./db";
import { SiteContent } from "../models/SiteContent";
import {
  expCards as seedExp,
  testimonials as seedTestimonials,
  socialImgs as seedSocials,
  techStackIcons as seedSkills,
  abilities as seedAbilities,
  counterItems as seedCounters,
} from "./content";

export const SECTIONS = {
  projects: null, // lives in components data file; override supported
  expCards: seedExp,
  testimonials: seedTestimonials,
  socialImgs: seedSocials,
  techStackIcons: seedSkills,
  abilities: seedAbilities,
  counterItems: seedCounters,
};

export const getSection = async (key) => {
  const seed = SECTIONS[key];
  try {
    await dbConnect();
    const doc = await SiteContent.findOne({ key }).lean();
    if (doc && Array.isArray(doc.data) && doc.data.length) return doc.data;
  } catch {
    /* fall through to seed */
  }
  return seed ?? [];
};

export const setSection = async (key, data) => {
  await dbConnect();
  await SiteContent.findOneAndUpdate(
    { key },
    { key, data },
    { upsert: true, new: true }
  );
};

export const resetSection = async (key) => {
  try {
    await dbConnect();
    await SiteContent.deleteOne({ key });
  } catch {
    /* nothing stored */
  }
};

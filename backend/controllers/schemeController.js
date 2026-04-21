import Scheme from '../models/Scheme.js';

export const getAllSchemes = async (req, res) => {
  try {
    const schemes = await Scheme.find().sort({ createdAt: -1 });
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createScheme = async (req, res) => {
  try {
    const { title, ministry, description, officialLink } = req.body;

    if (!title || !ministry || !description || !officialLink) {
      return res.status(400).json({ 
        message: 'Please provide all required fields' 
      });
    }

    const scheme = await Scheme.create({
      title,
      ministry,
      description,
      officialLink
    });

    res.status(201).json(scheme);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


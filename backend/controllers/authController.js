import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'your-secret-key-change-in-production', {
    expiresIn: '30d'
  });
};

const ensureDatabaseConnection = (res) => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      message: 'Database is not connected. Start MongoDB and try again.'
    });
    return false;
  }

  return true;
};

export const register = async (req, res) => {
  try {
    if (!ensureDatabaseConnection(res)) return;

    const { name, email, password, role, city, location, farmSize, soilType } = req.body;

    // Validation
    if (!name || !email || !password || !city || !location || !location.lat || !location.lon) {
      return res.status(400).json({ 
        message: 'Please provide all required fields including location coordinates' 
      });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'Farmer',
      city,
      location: {
        lat: parseFloat(location.lat),
        lon: parseFloat(location.lon)
      },
      farmSize: farmSize || 0,
      soilType: soilType || 'Unknown'
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        city: user.city,
        location: user.location,
        token: generateToken(user._id)
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    if (!ensureDatabaseConnection(res)) return;

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email });

    if (user && (await user.comparePassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        city: user.city,
        location: user.location,
        farmSize: user.farmSize,
        soilType: user.soilType,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    if (!ensureDatabaseConnection(res)) return;

    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    if (!ensureDatabaseConnection(res)) return;

    const { name, city, location, farmSize, soilType } = req.body;
    
    const updateData = {};
    if (name) updateData.name = name;
    if (city) updateData.city = city;
    if (location && location.lat && location.lon) {
      updateData.location = {
        lat: parseFloat(location.lat),
        lon: parseFloat(location.lon)
      };
    }
    if (farmSize !== undefined) updateData.farmSize = farmSize;
    if (soilType) updateData.soilType = soilType;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


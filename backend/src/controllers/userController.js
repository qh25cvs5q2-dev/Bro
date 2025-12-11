const User = require('../models/User');
const { validateName, validatePhone } = require('../utils/validation');

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const stats = await User.getUserStats(req.userId);

    res.json({
      user,
      stats,
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone, bio } = req.body;
    const updates = {};

    if (firstName !== undefined) {
      const validation = validateName(firstName, 'First name');
      if (!validation.valid) {
        return res.status(400).json({ error: validation.error });
      }
      updates.first_name = firstName;
    }

    if (lastName !== undefined) {
      const validation = validateName(lastName, 'Last name');
      if (!validation.valid) {
        return res.status(400).json({ error: validation.error });
      }
      updates.last_name = lastName;
    }

    if (phone !== undefined) {
      if (phone) {
        const validation = validatePhone(phone);
        if (!validation.valid) {
          return res.status(400).json({ error: validation.error });
        }
      }
      updates.phone = phone;
    }

    if (bio !== undefined) {
      if (bio && bio.length > 1000) {
        return res.status(400).json({ error: 'Bio must be less than 1000 characters' });
      }
      updates.bio = bio;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    const updatedUser = await User.update(req.userId, updates);

    res.json({
      message: 'Profile updated successfully',
      user: updatedUser,
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const avatarUrl = `/uploads/${req.file.filename}`;
    const updatedUser = await User.update(req.userId, { avatar_url: avatarUrl });

    res.json({
      message: 'Avatar updated successfully',
      avatarUrl: updatedUser.avatar_url,
    });
  } catch (error) {
    console.error('Update avatar error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getListings = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;

    const listings = await User.getUserListings(req.userId, limit, offset);

    res.json({ listings });
  } catch (error) {
    console.error('Get listings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getRatings = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;

    const ratings = await User.getUserRatings(req.userId, limit, offset);

    res.json({ ratings });
  } catch (error) {
    console.error('Get ratings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  updateAvatar,
  getListings,
  getRatings,
};

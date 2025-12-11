const bcrypt = require('bcrypt');
const pool = require('../config/database');

const SALT_ROUNDS = 10;

class User {
  static async create(userData) {
    const { email, password, firstName, lastName, phone } = userData;
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const result = await pool.query(
      `INSERT INTO users (email, password_hash, first_name, last_name, phone) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING id, email, first_name, last_name, phone, bio, avatar_url, created_at`,
      [email.toLowerCase(), passwordHash, firstName, lastName, phone]
    );

    return result.rows[0];
  }

  static async findByEmail(email) {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email.toLowerCase()]
    );
    return result.rows[0];
  }

  static async findById(id) {
    const result = await pool.query(
      'SELECT id, email, first_name, last_name, phone, bio, avatar_url, created_at, updated_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async update(id, updates) {
    const allowedFields = ['first_name', 'last_name', 'phone', 'bio', 'avatar_url'];
    const fields = [];
    const values = [];
    let paramCount = 1;

    Object.keys(updates).forEach((key) => {
      if (allowedFields.includes(key) && updates[key] !== undefined) {
        fields.push(`${key} = $${paramCount}`);
        values.push(updates[key]);
        paramCount++;
      }
    });

    if (fields.length === 0) {
      throw new Error('No valid fields to update');
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE users 
      SET ${fields.join(', ')} 
      WHERE id = $${paramCount}
      RETURNING id, email, first_name, last_name, phone, bio, avatar_url, created_at, updated_at
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async updatePassword(id, newPassword) {
    const passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
    await pool.query(
      'UPDATE users SET password_hash = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
      [passwordHash, id]
    );
  }

  static async verifyPassword(email, password) {
    const user = await this.findByEmail(email);
    if (!user) {
      return null;
    }

    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      return null;
    }

    const { password_hash, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  static async getUserStats(userId) {
    const ratingsResult = await pool.query(
      `SELECT 
        COUNT(*) as total_ratings,
        COALESCE(AVG(rating), 0) as average_rating
       FROM ratings 
       WHERE user_id = $1`,
      [userId]
    );

    const listingsResult = await pool.query(
      `SELECT 
        COUNT(*) as total_listings,
        COUNT(CASE WHEN status = 'active' THEN 1 END) as active_listings
       FROM listings 
       WHERE user_id = $1`,
      [userId]
    );

    return {
      ratings: ratingsResult.rows[0],
      listings: listingsResult.rows[0],
    };
  }

  static async getUserListings(userId, limit = 10, offset = 0) {
    const result = await pool.query(
      `SELECT id, title, description, price, status, created_at, updated_at 
       FROM listings 
       WHERE user_id = $1 
       ORDER BY created_at DESC 
       LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );

    return result.rows;
  }

  static async getUserRatings(userId, limit = 10, offset = 0) {
    const result = await pool.query(
      `SELECT r.id, r.rating, r.comment, r.created_at,
              u.first_name as rated_by_first_name, 
              u.last_name as rated_by_last_name,
              l.title as listing_title
       FROM ratings r
       LEFT JOIN users u ON r.rated_by = u.id
       LEFT JOIN listings l ON r.listing_id = l.id
       WHERE r.user_id = $1 
       ORDER BY r.created_at DESC 
       LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );

    return result.rows;
  }
}

module.exports = User;

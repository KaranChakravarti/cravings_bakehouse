import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

export async function initDb() {
  const client = await pool.connect();
  try {
    // Create tables in a single transaction
    await client.query('BEGIN');
    
    await client.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        price TEXT NOT NULL,
        description TEXT,
        image_id TEXT
      );

      CREATE TABLE IF NOT EXISTS events (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        image_id TEXT
      );

      CREATE TABLE IF NOT EXISTS blogs (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        date TEXT NOT NULL,
        content TEXT,
        image_id TEXT
      );

      CREATE TABLE IF NOT EXISTS testimonials (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        review TEXT NOT NULL,
        rating INTEGER
      );

      CREATE TABLE IF NOT EXISTS gallery (
        id SERIAL PRIMARY KEY,
        category TEXT NOT NULL,
        image_id TEXT
      );
    `);

    // Check if we need to seed
    const productCountResult = await client.query('SELECT COUNT(*) FROM products');
    const productCount = parseInt(productCountResult.rows[0].count);

    if (productCount === 0) {
      console.log('Seeding PostgreSQL database...');
      
      // Products
      await client.query('INSERT INTO products (name, category, price, description, image_id) VALUES ($1, $2, $3, $4, $5)', ["Belgian Chocolate Cake", "cakes", "₹1,500", "Rich and decadent dark chocolate layers.", "featured-cake-1"]);
      await client.query('INSERT INTO products (name, category, price, description, image_id) VALUES ($1, $2, $3, $4, $5)', ["Fresh Fruit Gateau", "cakes", "₹1,800", "Light sponge with fresh seasonal fruits.", "featured-cake-2"]);
      await client.query('INSERT INTO products (name, category, price, description, image_id) VALUES ($1, $2, $3, $4, $5)', ["Butter Croissant", "pastries", "₹120", "Flaky, buttery French classic.", "pastry-1"]);
      await client.query('INSERT INTO products (name, category, price, description, image_id) VALUES ($1, $2, $3, $4, $5)', ["Blueberry Cupcake", "cupcakes", "₹95", "Moist vanilla cake with blueberry filling.", "cupcake-1"]);
      await client.query('INSERT INTO products (name, category, price, description, image_id) VALUES ($1, $2, $3, $4, $5)', ["Sea Salt Brownie", "brownies", "₹150", "Fudgy brownie with a hint of sea salt.", "brownie"]);
      await client.query('INSERT INTO products (name, category, price, description, image_id) VALUES ($1, $2, $3, $4, $5)', ["Red Velvet Pastry", "pastries", "₹180", "Classic red velvet with cream cheese.", "rv-1"]);

      // Events
      await client.query('INSERT INTO events (title, date, time, image_id) VALUES ($1, $2, $3, $4)', ["Cupcake Decorating Workshop", "June 15, 2024", "11:00 AM", "workshop-1"]);
      await client.query('INSERT INTO events (title, date, time, image_id) VALUES ($1, $2, $3, $4)', ["Artisan Bread Making", "June 22, 2024", "2:00 PM", "bread-1"]);

      // Blogs
      await client.query('INSERT INTO blogs (title, date, content, image_id) VALUES ($1, $2, $3, $4)', ["5 Tips for the Perfect Fluffy Sponge", "May 12, 2024", "Learn the secrets to the perfect rise...", "blog-1"]);
      await client.query('INSERT INTO blogs (title, date, content, image_id) VALUES ($1, $2, $3, $4)', ["Why We Use Belgian Chocolate", "May 20, 2024", "Quality matters when it comes to chocolate...", "choc-1"]);
      await client.query('INSERT INTO blogs (title, date, content, image_id) VALUES ($1, $2, $3, $4)', ["The History of the Macaron", "June 01, 2024", "Discover where these colorful treats came from...", "mac-1"]);

      // Testimonials
      await client.query('INSERT INTO testimonials (name, review, rating) VALUES ($1, $2, $3)', ["Ananya Sharma", "The wedding cake was absolutely breathtaking! Everyone loved the flavor.", 5]);
      await client.query('INSERT INTO testimonials (name, review, rating) VALUES ($1, $2, $3)', ["Rahul Varma", "Best brownies in Hyderabad. Period. They are so fudgy and delicious.", 5]);
      await client.query('INSERT INTO testimonials (name, review, rating) VALUES ($1, $2, $3)', ["Sita Reddy", "My daughter's birthday cake was perfect. The custom design was spot on!", 4]);

      // Gallery
      await client.query('INSERT INTO gallery (category, image_id) VALUES ($1, $2)', ["Wedding Cakes", "hero-cake"]);
      await client.query('INSERT INTO gallery (category, image_id) VALUES ($1, $2)', ["Birthday Cakes", "bday-1"]);
      await client.query('INSERT INTO gallery (category, image_id) VALUES ($1, $2)', ["Custom Designs", "gallery-1"]);
      await client.query('INSERT INTO gallery (category, image_id) VALUES ($1, $2)', ["Wedding Cakes", "wed-2"]);
      await client.query('INSERT INTO gallery (category, image_id) VALUES ($1, $2)', ["Custom Designs", "cust-2"]);
      await client.query('INSERT INTO gallery (category, image_id) VALUES ($1, $2)', ["Birthday Cakes", "bday-2"]);
    }

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Database initialization error:', error);
    throw error;
  } finally {
    client.release();
  }
}

export default pool;
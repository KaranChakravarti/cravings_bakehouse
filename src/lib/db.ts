
import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'bakery.db');
const db = new Database(dbPath);

// Initialize tables and seed data
export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price TEXT NOT NULL,
      description TEXT,
      image_id TEXT
    );

    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      image_id TEXT
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      date TEXT NOT NULL,
      content TEXT,
      image_id TEXT
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      review TEXT NOT NULL,
      rating INTEGER
    );

    CREATE TABLE IF NOT EXISTS gallery (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      image_id TEXT
    );
  `);

  // Seed data if products table is empty
  const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };
  if (productCount.count === 0) {
    const insertProduct = db.prepare('INSERT INTO products (name, category, price, description, image_id) VALUES (?, ?, ?, ?, ?)');
    insertProduct.run("Belgian Chocolate Cake", "cakes", "₹1,500", "Rich and decadent dark chocolate layers.", "featured-cake-1");
    insertProduct.run("Fresh Fruit Gateau", "cakes", "₹1,800", "Light sponge with fresh seasonal fruits.", "featured-cake-2");
    insertProduct.run("Butter Croissant", "pastries", "₹120", "Flaky, buttery French classic.", "pastry-1");
    insertProduct.run("Blueberry Cupcake", "cupcakes", "₹95", "Moist vanilla cake with blueberry filling.", "cupcake-1");
    insertProduct.run("Sea Salt Brownie", "brownies", "₹150", "Fudgy brownie with a hint of sea salt.", "brownie");
    insertProduct.run("Red Velvet Pastry", "pastries", "₹180", "Classic red velvet with cream cheese.", "rv-1");

    const insertEvent = db.prepare('INSERT INTO events (title, date, time, image_id) VALUES (?, ?, ?, ?)');
    insertEvent.run("Cupcake Decorating Workshop", "June 15, 2024", "11:00 AM", "workshop-1");
    insertEvent.run("Artisan Bread Making", "June 22, 2024", "2:00 PM", "bread-1");

    const insertBlog = db.prepare('INSERT INTO blogs (title, date, content, image_id) VALUES (?, ?, ?, ?)');
    insertBlog.run("5 Tips for the Perfect Fluffy Sponge", "May 12, 2024", "Learn the secrets to the perfect rise...", "blog-1");
    insertBlog.run("Why We Use Belgian Chocolate", "May 20, 2024", "Quality matters when it comes to chocolate...", "choc-1");
    insertBlog.run("The History of the Macaron", "June 01, 2024", "Discover where these colorful treats came from...", "mac-1");

    const insertTestimonial = db.prepare('INSERT INTO testimonials (name, review, rating) VALUES (?, ?, ?)');
    insertTestimonial.run("Ananya Sharma", "The wedding cake was absolutely breathtaking! Everyone loved the flavor.", 5);
    insertTestimonial.run("Rahul Varma", "Best brownies in Hyderabad. Period. They are so fudgy and delicious.", 5);
    insertTestimonial.run("Sita Reddy", "My daughter's birthday cake was perfect. The custom design was spot on!", 4);

    const insertGallery = db.prepare('INSERT INTO gallery (category, image_id) VALUES (?, ?)');
    insertGallery.run("Wedding Cakes", "hero-cake");
    insertGallery.run("Birthday Cakes", "bday-1");
    insertGallery.run("Custom Designs", "gallery-1");
    insertGallery.run("Wedding Cakes", "wed-2");
    insertGallery.run("Custom Designs", "cust-2");
    insertGallery.run("Birthday Cakes", "bday-2");
    insertGallery.run("Cupcakes", "cupcake-1");
    insertGallery.run("Pastries", "pastry-1");
  }
}

export default db;

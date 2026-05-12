
'use server';

import db, { initDb } from '@/lib/db';

initDb();

export async function getProducts() {
  return db.prepare('SELECT * FROM products').all();
}

export async function getEvents() {
  return db.prepare('SELECT * FROM events').all();
}

export async function getBlogs() {
  return db.prepare('SELECT * FROM blogs').all();
}

export async function getTestimonials() {
  return db.prepare('SELECT * FROM testimonials').all();
}

export async function getGalleryItems() {
  return db.prepare('SELECT * FROM gallery').all();
}

export async function addProduct(product: { name: string, category: string, price: string, description: string, image_id: string }) {
  const insert = db.prepare('INSERT INTO products (name, category, price, description, image_id) VALUES (?, ?, ?, ?, ?)');
  return insert.run(product.name, product.category, product.price, product.description, product.image_id);
}

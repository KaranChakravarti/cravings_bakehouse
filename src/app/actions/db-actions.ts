'use server';

import db, { initDb } from '@/lib/db';
import { revalidatePath } from 'next/cache';

initDb();

export async function getProducts() {
  return db.prepare('SELECT * FROM products ORDER BY id DESC').all();
}

export async function getEvents() {
  return db.prepare('SELECT * FROM events ORDER BY id DESC').all();
}

export async function getBlogs() {
  return db.prepare('SELECT * FROM blogs ORDER BY id DESC').all();
}

export async function getTestimonials() {
  return db.prepare('SELECT * FROM testimonials ORDER BY id DESC').all();
}

export async function getGalleryItems() {
  return db.prepare('SELECT * FROM gallery ORDER BY id DESC').all();
}

export async function addProduct(product: { name: string, category: string, price: string, description: string, image_id: string }) {
  const insert = db.prepare('INSERT INTO products (name, category, price, description, image_id) VALUES (?, ?, ?, ?, ?)');
  const result = insert.run(product.name, product.category, product.price, product.description, product.image_id);
  revalidatePath('/admin');
  revalidatePath('/menu');
  revalidatePath('/');
  return result;
}

export async function addEvent(event: { title: string, date: string, time: string, image_id: string }) {
  const insert = db.prepare('INSERT INTO events (title, date, time, image_id) VALUES (?, ?, ?, ?)');
  const result = insert.run(event.title, event.date, event.time, event.image_id);
  revalidatePath('/admin');
  revalidatePath('/events-blogs');
  return result;
}

export async function addBlog(blog: { title: string, date: string, content: string, image_id: string }) {
  const insert = db.prepare('INSERT INTO blogs (title, date, content, image_id) VALUES (?, ?, ?, ?)');
  const result = insert.run(blog.title, blog.date, blog.content, blog.image_id);
  revalidatePath('/admin');
  revalidatePath('/events-blogs');
  return result;
}

export async function deleteProduct(id: number) {
  db.prepare('DELETE FROM products WHERE id = ?').run(id);
  revalidatePath('/admin');
  revalidatePath('/menu');
}

export async function deleteEvent(id: number) {
  db.prepare('DELETE FROM events WHERE id = ?').run(id);
  revalidatePath('/admin');
  revalidatePath('/events-blogs');
}

export async function deleteBlog(id: number) {
  db.prepare('DELETE FROM blogs WHERE id = ?').run(id);
  revalidatePath('/admin');
  revalidatePath('/events-blogs');
}

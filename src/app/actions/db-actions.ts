'use server';

import pool, { initDb } from '@/lib/db';
import { revalidatePath } from 'next/cache';

let initializationPromise: Promise<void> | null = null;

async function ensureDb() {
  if (!initializationPromise) {
    initializationPromise = initDb();
  }
  return initializationPromise;
}

export async function getProducts() {
  await ensureDb();
  try {
    const res = await pool.query('SELECT * FROM products ORDER BY id DESC');
    return res.rows;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export async function getEvents() {
  await ensureDb();
  try {
    const res = await pool.query('SELECT * FROM events ORDER BY id DESC');
    return res.rows;
  } catch (error) {
    console.error('Error fetching events:', error);
    return [];
  }
}

export async function getBlogs() {
  await ensureDb();
  try {
    const res = await pool.query('SELECT * FROM blogs ORDER BY id DESC');
    return res.rows;
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return [];
  }
}

export async function getTestimonials() {
  await ensureDb();
  try {
    const res = await pool.query('SELECT * FROM testimonials ORDER BY id DESC');
    return res.rows;
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return [];
  }
}

export async function getGalleryItems() {
  await ensureDb();
  try {
    const res = await pool.query('SELECT * FROM gallery ORDER BY id DESC');
    return res.rows;
  } catch (error) {
    console.error('Error fetching gallery items:', error);
    return [];
  }
}

export async function addProduct(product: { name: string, category: string, price: string, description: string, image_id: string }) {
  await ensureDb();
  const res = await pool.query(
    'INSERT INTO products (name, category, price, description, image_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [product.name, product.category, product.price, product.description, product.image_id]
  );
  revalidatePath('/admin');
  revalidatePath('/menu');
  revalidatePath('/');
  return res.rows[0];
}

export async function addEvent(event: { title: string, date: string, time: string, image_id: string }) {
  await ensureDb();
  const res = await pool.query(
    'INSERT INTO events (title, date, time, image_id) VALUES ($1, $2, $3, $4) RETURNING *',
    [event.title, event.date, event.time, event.image_id]
  );
  revalidatePath('/admin');
  revalidatePath('/events-blogs');
  return res.rows[0];
}

export async function addBlog(blog: { title: string, date: string, content: string, image_id: string }) {
  await ensureDb();
  const res = await pool.query(
    'INSERT INTO blogs (title, date, content, image_id) VALUES ($1, $2, $3, $4) RETURNING *',
    [blog.title, blog.date, blog.content, blog.image_id]
  );
  revalidatePath('/admin');
  revalidatePath('/events-blogs');
  return res.rows[0];
}

export async function deleteProduct(id: number) {
  await ensureDb();
  await pool.query('DELETE FROM products WHERE id = $1', [id]);
  revalidatePath('/admin');
  revalidatePath('/menu');
}

export async function deleteEvent(id: number) {
  await ensureDb();
  await pool.query('DELETE FROM events WHERE id = $1', [id]);
  revalidatePath('/admin');
  revalidatePath('/events-blogs');
}

export async function deleteBlog(id: number) {
  await ensureDb();
  await pool.query('DELETE FROM blogs WHERE id = $1', [id]);
  revalidatePath('/admin');
  revalidatePath('/events-blogs');
}
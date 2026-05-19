import { NextResponse } from 'next/server';
import pool from '@/lib/db';

const TABLE_NAME = 'ingredients'; 

export async function GET() {
  try {
    const result = await pool.query(`SELECT * FROM ${TABLE_NAME} ORDER BY id DESC`);
    return NextResponse.json({ success: true, data: result.rows });
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json(
      { success: false, error: 'Fehler beim Abrufen der Zutaten' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, category, calories, carbs_g, protein_g, 
        fats_g, fiber_g, is_vegan, is_vegetarian, is_expensive} = body;

    const result = await pool.query(
      `INSERT INTO ${TABLE_NAME} (name, category, calories, carbs_g, 
      protein_g, fats_g, fiber_g, is_vegan, is_vegetarian, is_expensive) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *`,
      [name, category, calories, carbs_g, protein_g, 
        fats_g, fiber_g, is_vegan, is_vegetarian, is_expensive]
    );

    return NextResponse.json({ success: true, data: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error('POST Error:', error);
    return NextResponse.json(
      { success: false, error: 'Fehler beim Erstellen' },
      { status: 500 }
    );
  }
}
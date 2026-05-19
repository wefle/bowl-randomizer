import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    // Test: Hole die Version der Datenbank
    const result = await pool.query('SELECT version()');
    
    return NextResponse.json({
      success: true,
      message: 'Verbindung zur Datenbank erfolgreich!',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Fehler bei der Datenbankverbindung' },
      { status: 500 }
    );
  }
}
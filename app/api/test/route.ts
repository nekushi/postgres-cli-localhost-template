// CHECK CONNECTION

/*
import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET() {
  try {
    const result = await pool.query("SELECT 1 AS ok");
    return NextResponse.json({
      connected: true,
      postgres: result.rows[0].ok,
    });
  } catch (error) {
    return NextResponse.json(
      {
        connected: false,
        error: String(error),
      },
      { status: 500 }
    );
  }
}
*/

// SAMPLE GET

/*
import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await pool.query("SELECT * FROM prac.names"); // use full schema
    return NextResponse.json(result.rows);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Database error", details: String(err) },
      { status: 500 }
    );
  }
}
*/

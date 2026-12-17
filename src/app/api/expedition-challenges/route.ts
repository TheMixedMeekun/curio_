import { NextResponse } from "next/server";
import { Pool } from "pg";
export const runtime = "nodejs";
const globalForPg = globalThis as typeof globalThis & { curioPool?: Pool };
function db(){ if(!process.env.DATABASE_URL) throw new Error("Database is not configured"); if(!globalForPg.curioPool) globalForPg.curioPool=new Pool({connectionString:process.env.DATABASE_URL,max:2,idleTimeoutMillis:30000,connectionTimeoutMillis:10000,ssl:{rejectUnauthorized:false}}); return globalForPg.curioPool; }
export async function GET(){
  try{
    const pool=db();
    const c=await pool.query("SELECT id,title,prompt,context FROM expedition_challenges WHERE active=true ORDER BY created_at DESC LIMIT 1");
    if(!c.rows.length) return NextResponse.json({challenge:null,submissions:[]});
    const s=await pool.query("SELECT id,display_name,response,created_at FROM expedition_submissions WHERE challenge_id=$1 AND status='approved' ORDER BY created_at DESC LIMIT 20",[c.rows[0].id]);
    return NextResponse.json({challenge:c.rows[0],submissions:s.rows},{headers:{"Cache-Control":"no-store"}});
  }catch(error){ console.error("Expedition challenge read failed",error); return NextResponse.json({error:"Community challenge is temporarily unavailable."},{status:503}); }
}

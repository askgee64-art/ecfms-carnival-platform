import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase admin client for secure backend operations
const getSupabaseAdmin = () => createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'dummy'
);

export async function GET(req: Request) {
  try {
    const supabaseAdmin = getSupabaseAdmin();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');

    let query = supabaseAdmin.from('tickets').select(`
      id,
      qr_code_data,
      status,
      checked_in_at,
      ticket_types ( name, price_ngn, description ),
      orders ( total_amount, currency, status )
    `);

    if (userId) {
      query = query.eq('user_id', userId);
    }

    const { data: tickets, error } = await query;

    if (error) throw error;

    return NextResponse.json({ success: true, data: tickets });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

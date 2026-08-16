import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const getSupabaseAdmin = () => createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'dummy'
);

export async function GET(req: Request) {
  try {
    const supabaseAdmin = getSupabaseAdmin();
    const { searchParams } = new URL(req.url);
    const vendorId = searchParams.get('vendorId');
    const type = searchParams.get('type');

    let query = supabaseAdmin.from('products').select(`
      id, name, description, price, currency, type, inventory_count, images, is_active,
      vendors ( business_name, logo_url )
    `).eq('is_active', true);

    if (vendorId) query = query.eq('vendor_id', vendorId);
    if (type) query = query.eq('type', type);

    const { data: products, error } = await query;

    if (error) throw error;

    return NextResponse.json({ success: true, data: products });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

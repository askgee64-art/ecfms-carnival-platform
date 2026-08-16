import { NextResponse } from 'next/server';
import { PaymentOrchestrator } from '@/services/payments/orchestrator';

const paymentOrchestrator = new PaymentOrchestrator();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, currency, email, provider } = body;

    const result = await paymentOrchestrator.processPayment({
      amount,
      currency,
      email,
      provider
    });

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

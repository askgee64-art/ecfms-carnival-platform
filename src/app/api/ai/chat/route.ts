import { NextResponse } from 'next/server';
import { AIOrchestrator } from '@/services/ai/orchestrator';
import { createClient } from '@supabase/supabase-js';

const aiOrchestrator = new AIOrchestrator();
const getSupabaseAdmin = () => createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'dummy'
);

export async function POST(req: Request) {
  try {
    const supabaseAdmin = getSupabaseAdmin();
    const { message, sessionId, language = 'English' } = await req.json();

    if (!message) {
      return NextResponse.json({ success: false, error: 'Message is required' }, { status: 400 });
    }

    // 1. (Optional) Fetch RAG Context from Supabase Knowledge Base here
    // const { data: kbData } = await supabaseAdmin.from('knowledge_base').select('content').limit(3);
    // const context = kbData?.map(kb => kb.content).join('\n\n') || '';
    const context = "Ndi Igbo Worldwide Cultural Carnival takes place in December 2026 at Michael Okpara Square, Enugu.";

    // 2. Query AI Orchestrator
    const systemInstruction = `You are the official AI Assistant for the Ndi Igbo Worldwide Cultural Carnival.
    The carnival is in December 2026 in Enugu, Nigeria.
    Please respond in ${language}.
    Be helpful, polite, and culturally respectful.`;

    const response = await aiOrchestrator.generateResponse({
      prompt: message,
      context: context,
      systemInstruction: systemInstruction
    });

    // 3. Log conversation to DB (optional)
    // await supabaseAdmin.from('chat_history').insert({ session_id: sessionId, user_message: message, ai_response: response.text });

    return NextResponse.json({ success: true, data: response });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// app/api/grok/route.ts
import { streamText } from 'ai';
import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if(!text)return new Response(JSON.stringify({
      error:"the message is empty"
    }))
    const result =  streamText({
      model: 'xai/grok-3',
      prompt: text,
    });

    // Stream it to the client
    return result.toTextStreamResponse();
  } catch (error) {
    console.error('Streaming API Error:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
    });
  }
}

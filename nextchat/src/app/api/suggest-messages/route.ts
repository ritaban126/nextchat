// import { createOpenAI } from '@ai-sdk/openai';
// import { streamText } from 'ai';
// import { NextResponse } from 'next/server';

// const openai = createOpenAI({
//   apiKey: process.env.OPENAI_API_KEY ?? '',
// });

// export const runtime = 'edge';

// export async function POST(req: Request) {
//   try {
//     const prompt =
//       "Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started?||If you could have dinner with any historical figure, who would it be?||What's a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment.";

//     const result = await streamText({
//       model: openai('gpt-3.5-turbo'),
//       prompt,
//     });

//     return result.toTextStreamResponse(); // ✅ fixed
//   } catch (error) {
//     if (error instanceof Error) {
//       const status = (error as any)?.status ?? 500;
//       const name = error.name;
//       const message = error.message;
//       const headers = (error as any)?.headers ?? {};
//       return NextResponse.json({ name, status, headers, message }, { status });
//     } else {
//       console.error('An unexpected error occurred:', error);
//       throw error;
//     }
//   }
// }


// import { createOpenAI } from '@ai-sdk/openai';
// import { streamText } from 'ai';
// import { NextResponse } from 'next/server';

// const openai = createOpenAI({
//   apiKey: process.env.OPENAI_API_KEY ?? '',
// });

// export const runtime = 'edge';
// export const maxDuration = 30;

// export async function POST(req: Request) {
//   try {
//     const prompt =
//       "Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started?||If you could have dinner with any historical figure, who would it be?||What's a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment.";

//     const result = streamText({
//       model: openai('gpt-4o'),
//       prompt,
//       maxOutputTokens: 400,        // ✅ renamed from maxTokens in AI SDK v6
//     });

//     return result.toUIMessageStreamResponse(); // ✅ renamed from toDataStreamResponse in AI SDK v6
//   } catch (error) {
//     if (error instanceof Error) {
//       const status = (error as any)?.status ?? 500;
//       const name = error.name;
//       const message = error.message;
//       const headers = (error as any)?.headers ?? {};
//       return NextResponse.json({ name, status, headers, message }, { status });
//     } else {
//       console.error('An unexpected error occurred:', error);
//       throw error;
//     }
//   }
// }



import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { streamText } from 'ai';
import { NextResponse } from 'next/server';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY ?? '',
});

export const runtime = 'edge';
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const prompt =
      "Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started?||If you could have dinner with any historical figure, who would it be?||What's a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment.";

    const result = streamText({
      model: google('gemini-1.5-flash'), // ✅ free model
      prompt,
      maxOutputTokens: 400
    });

    return result.toTextStreamResponse();
  } catch (error) {
    if (error instanceof Error) {
      const status = (error as any)?.status ?? 500;
      const name = error.name;
      const message = error.message;
      const headers = (error as any)?.headers ?? {};
      return NextResponse.json({ name, status, headers, message }, { status });
    } else {
      console.error('An unexpected error occurred:', error);
      throw error;
    }
  }
}
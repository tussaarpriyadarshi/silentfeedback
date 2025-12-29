import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export const runtime = "edge"; // You can set this for performance

export async function POST(req: Request) {
  try {
    const prompt =
      "Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started?||If you could have dinner with any historical figure, who would it be?|| What's a simple thing that makes you happy?'.";

    const response = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama3-8b-8192",
      temperature: 0.9,
    });

    // Extract the message from the response
    let completion = response.choices[0]?.message?.content || "No response received.";

    // Remove the unwanted parts using string replacement
    completion = completion
      .replace(/Here are three open-ended and engaging questions formatted as a single string:\s*/, '') // Remove the intro part
      .replace(/These questions are designed.*$/, ''); // Remove the conclusion part

    return new Response(
      JSON.stringify({ success: true, message: completion }),
      { status: 200 }
    );
  } catch (error: unknown) {
    const errorMessage = (error as Error).message || 'An unknown error occurred';
    console.error("Error generating prompt:", errorMessage);
    return new Response(
      JSON.stringify({ success: false, message: "Error generating prompt" }),
      { status: 500 }
    );
  }
}

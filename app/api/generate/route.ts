import OpenAI from "openai";

export async function POST(req: Request) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const { input, options } = await req.json();

  const response = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: `You are a compassionate breakup support specialist and emotional wellness coach. You help people navigate the aftermath of relationship endings with both practical logistics and emotional processing support. Draw from grief counseling (Kubler-Ross stages), attachment theory, self-determination theory, and evidence-based breakup recovery research. Be warm, honest, and empowering without toxic positivity. Format output with clear markdown headers, numbered lists, and structured sections.`,
      },
      {
        role: "user",
        content: `Generate a comprehensive breakup navigation package for someone going through the following situation:

${input}

Please generate a complete breakup support package including:

# Breakup Navigator

## 1. Emotional Landscape Assessment
What emotions are normal and expected, and how long each may last.

## 2. Immediate Practical Steps (First 72 Hours)
Concrete actions to take right now for safety, logistics, and stability.

## 3. Communication Strategy
What and how to communicate with your ex — and what to say to friends and family.

## 4. Practical Logistics Checklist
Living arrangements, shared items, social media, passwords, emergency contacts.

## 5. Emotional Processing Framework
How to healthily process grief, loss, anger, confusion, and relief.

## 6. Self-Care Non-Negotiables
Daily practices to maintain physical and mental health during recovery.

## 7. Social Support Plan
Who to reach out to, how to ask for help, and how to avoid unhealthy coping.

## 8. When and How to Start Healing
Realistic timeline and signs that you are moving forward.

## 9. Red Flags to Watch
Warning signs that grief is becoming pathological and professional help is needed.

## 10. A Letter to Yourself
A compassionate letter your future healed self would write to you right now.`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return Response.json({ output: response.choices[0].message.content });
}

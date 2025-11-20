import fetch from "node-fetch";

export async function handler(event, context) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Only POST allowed" };
  }

  const { message } = JSON.parse(event.body);

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4",
      messages: [
        { role: "system", content: "You are my personal assistant. Be helpful, friendly, and clear." },
        { role: "user", content: message }
      ],
      max_tokens: 300
    })
  });

  const data = await response.json();
  return { statusCode: 200, body: JSON.stringify({ reply: data.choices[0].message.content }) };
}

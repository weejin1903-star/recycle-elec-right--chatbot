export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/chat") {
      const body = await request.json();
      const userMessage = body.message;

      // Call OpenAI API
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-4",
          messages: [
            { role: "system", content: "You are an AI chatbot that teaches users about electronic waste recycling." },
            { role: "user", content: userMessage }
          ]
        })
      });

      const data = await response.json();
      return new Response(JSON.stringify({ reply: data.choices[0].message.content }), {
        headers: { "Content-Type": "application/json" }
      });
    }

    return new Response("Welcome to Recycle‑Elec‑Right Chatbot!");
  }
}

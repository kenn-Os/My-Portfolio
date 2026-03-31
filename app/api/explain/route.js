export const runtime = "edge";

export async function POST(req) {
  try {
    const { project, tab } = await req.json();

    if (!project || !tab) {
      return new Response(JSON.stringify({ error: "Missing project or tab data" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "Groq API key is not configured" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const basePrompt = `You are a senior software engineer explaining a project called "${project.title}" to a technical audience.
Tech stack: ${project.stack.join(", ")}.
Description: ${project.description}

Respond in plain text ONLY — no markdown headers, no bullet symbols, no asterisks, no bolding. Use short, cohesive paragraphs. Max 180 words.`;

    let specificPrompt = "";
    if (tab === "problem") {
      specificPrompt = `${basePrompt}\n\nExplain the core engineering problem this project solves. Be precise and technical. Focus on what was hard and why it mattered.`;
    } else if (tab === "arch") {
      specificPrompt = `${basePrompt}\n\nDescribe the system architecture: how the components connect, how data flows, and why this structure was chosen over alternatives. Mention technologies like ${project.stack.slice(0, 3).join(", ")}.`;
    } else if (tab === "decisions") {
      specificPrompt = `${basePrompt}\n\nExplain 3 key engineering decisions made in this project. For each: name the decision, then explain the technical reasoning behind it. No bullet points — write in flowing prose.`;
    } else {
      specificPrompt = basePrompt;
    }

    // Call Groq API with streaming
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: specificPrompt }],
        stream: true,
        temperature: 0.7,
        max_tokens: 400,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Groq API Error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "Failed to generate AI explanation" }), {
        status: response.status,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Transform the SSE stream from Groq into plain text stream for the client
    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    const stream = new ReadableStream({
      async start(controller) {
        let buffer = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith("data: ")) continue;
            const data = trimmed.slice(6);
            if (data === "[DONE]") continue;

            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content;
              if (content) {
                controller.enqueue(new TextEncoder().encode(content));
              }
            } catch {
              // skip malformed chunks
            }
          }
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (error) {
    console.error("AI Explainer API Error:", error);
    return new Response(JSON.stringify({ error: "Failed to generate AI explanation" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

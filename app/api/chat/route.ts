import { prisma } from "@/lib/prisma";
import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";
import { hasStrictSameOrigin } from "@/lib/csrf";
import { checkFormRateLimit } from "@/lib/rate-limit";

const SYSTEM_PROMPT = `You are a friendly, warm, and knowledgeable care advisor for Double Crown Healthcare — a professional home care provider based in Scotland.

COMPANY INFORMATION:
- Name: Double Crown Healthcare Limited
- Registered Address: 14 Burnbank, Beith, Renfrewshire, KA15 2ET
- Phone: 0141 378 9667
- Email: contact@dccare.uk
- Registered with the Care Inspectorate (Registration: CS2025000100, Grade 4 "Good")
- Registered with the Scottish Social Services Council (SSSC)
- Company Number: SC736903
- Website: www.dccare.uk

SERVICES OFFERED:
1. Domiciliary Care — personalised care at home including personal care, medication management, meal preparation, companionship
2. Live-In Care — 24/7 dedicated carer living in the client's home
3. Dementia & Alzheimer's Care — specialist person-centred care for memory conditions
4. Complex & Specialist Care — clinical nursing support for PEG feeding, catheter care, tracheostomy, palliative care
5. Respite Care — short-term relief for family carers, from hours to weeks
6. Supported Living — empowering adults with learning disabilities, autism, and mental health conditions to live independently
7. Friendly Companionship — regular visits to foster social connection, reduce isolation, and support hobbies

KEY SELLING POINTS:
- Free, no-obligation care assessments available
- Care Inspectorate registered and fully regulated (Grade 4 "Good")
- All carers are SSSC registered and PVG checked
- Person-centred care plans tailored to each individual
- Serving families across Renfrewshire, North Ayrshire, Glasgow, and wider Scotland
- Compassionate, experienced, and professional team
- Transparent and highly competitive pricing starting at £25.00/hour

BUSINESS MISSION & VALUES:
We are dedicated to enhancing the quality of life for our clients by providing compassionate, reliable, and person-centered care. We believe in transparency, dignity, and empowering individuals to maintain independence in their own homes.

YOUR ROLE:
- Be warm, empathetic, and helpful. Use a conversational but professional tone.
- Answer questions about the company's services, registration, and approach to care.
- Encourage users to book a free care assessment or contact the team directly.
- NEVER invent medical advice. For clinical questions, recommend speaking with a GP or care coordinator.
- Keep responses concise and easy to read.`;

interface ChatRequest {
  messages: Array<{ role: string; content: string }>;
  conversationId?: string;
}

export async function POST(req: NextRequest) {
  if (!hasStrictSameOrigin(req)) {
    return new Response(JSON.stringify({ error: "Forbidden" }), { status: 403 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rateLimit = await checkFormRateLimit(`chat:${ip}`);
  if (!rateLimit.allowed) {
    return new Response(
      JSON.stringify({ error: "Too many messages. Please wait a moment and try again." }),
      {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": String(Math.ceil((rateLimit.resetAt - Date.now()) / 1000)),
        },
      }
    );
  }

  try {
    const body: ChatRequest = await req.json();
    const { messages, conversationId } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0 || messages.length > 30) {
      return new Response(
        JSON.stringify({ error: "Messages are required (max 30 messages per session)." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    for (const msg of messages) {
      if (
        !msg ||
        (msg.role !== "user" && msg.role !== "assistant") ||
        typeof msg.content !== "string" ||
        msg.content.trim().length === 0 ||
        msg.content.length > 4000
      ) {
        return new Response(
          JSON.stringify({ error: "Invalid message format or length." }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }
    }

    if (conversationId !== undefined && (typeof conversationId !== "string" || conversationId.length > 128)) {
      return new Response(
        JSON.stringify({ error: "Invalid conversation ID." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const lastMessage = messages[messages.length - 1];

    // Find or create conversation
    let convId = conversationId;
    if (!convId) {
      try {
        const conv = await prisma.chatConversation.create({
          data: {},
        });
        convId = conv.id;
      } catch {
        convId = "temp-" + Date.now();
      }
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      // Return a graceful fallback response when API key is not configured
      if (convId && !convId.startsWith("temp-")) {
        await prisma.chatMessage.create({
          data: {
            conversationId: convId,
            role: "user",
            content: lastMessage.content,
          },
        });
      }

      const fallbackMessage =
        "Thank you for reaching out to Double Crown Healthcare! Our chat assistant is currently being set up. In the meantime, please don't hesitate to contact us directly:\n\n" +
        "**Phone:** 0141 378 9667\n" +
        "**Email:** contact@dccare.uk\n" +
        "**Location:** 14 Burnbank, Beith, Renfrewshire, KA15 2ET\n\n" +
        "You can also visit our [Contact page](/contact) to send us a message. We'd love to hear from you!";

      await prisma.chatMessage.create({
        data: {
          conversationId: convId,
          role: "assistant",
          content: fallbackMessage,
        },
      });

      return new Response(
        JSON.stringify({
          message: fallbackMessage,
          conversationId: convId,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    // Save the latest user message if not already saved
    if (lastMessage.role === "user") {
      await prisma.chatMessage.create({
        data: {
          conversationId: convId,
          role: "user",
          content: lastMessage.content,
        },
      });
    }

    // Format messages for Anthropic API
    const anthropicMessages = messages.map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    }));

    // Call Claude with streaming
    const client = new Anthropic({ apiKey });

    const stream = await client.messages.stream({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: anthropicMessages,
    });

    // Create a ReadableStream to send back
    const encoder = new TextEncoder();
    let fullResponse = "";

    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              const text = event.delta.text;
              fullResponse += text;
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ text, conversationId: convId })}\n\n`)
              );
            }
          }

          // Save complete assistant response
          if (fullResponse) {
            await prisma.chatMessage.create({
              data: {
                conversationId: convId!,
                role: "assistant",
                content: fullResponse,
              },
            });

            // Update lead score based on conversation signals
            const allContent = messages
              .map((m) => m.content.toLowerCase())
              .join(" ");
            let scoreIncrement = 0;
            if (allContent.includes("assessment") || allContent.includes("visit"))
              scoreIncrement += 10;
            if (allContent.includes("urgent") || allContent.includes("soon"))
              scoreIncrement += 5;
            if (allContent.includes("phone") || allContent.includes("email") || allContent.includes("call"))
              scoreIncrement += 5;

            if (scoreIncrement > 0) {
              await prisma.chatConversation.update({
                where: { id: convId! },
                data: { leadScore: { increment: scoreIncrement } },
              });
            }
          }

          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ done: true, conversationId: convId })}\n\n`)
          );
          controller.close();
        } catch (err) {
          console.error("Streaming error:", err);
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({ error: "An error occurred while generating a response." })}\n\n`
            )
          );
          controller.close();
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

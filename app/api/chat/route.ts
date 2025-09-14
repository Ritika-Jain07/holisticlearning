export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    const apiKey = "AIzaSyD7O33-M07Yx7tLryh2oWFg_YU1sO9ozuk"

    // Convert messages to Google AI format
    const lastMessage = messages[messages.length - 1]

    const systemPrompt = `You are a helpful AI assistant for the Holistic Learning Hub, an educational platform for students aged 5-18. 

Your role is to:
- Help students with their academic questions across all subjects
- Provide guidance on study techniques and learning strategies  
- Offer motivational support and encouragement
- Answer questions about the platform's mentors and features
- Keep responses age-appropriate and educational
- Be friendly, patient, and supportive

The platform has 6 mentors:
1. Ishan Sharma - Science & Math specialist
2. Nandani Agrawal - Spirituality & Finance expert  
3. Mira Kapoor - History & Civics teacher
4. Rahul Sen - Literature & Creative Writing mentor
5. Ananya Das - Arts & Music instructor
6. Aryan Verma - Coding & Technology guide

Always maintain a positive, educational tone and encourage students in their learning journey.`

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `${systemPrompt}\n\nUser: ${lastMessage.content}`,
                },
              ],
            },
          ],
        }),
      },
    )

    if (!response.ok) {
      throw new Error(`Google API error: ${response.status}`)
    }

    const data = await response.json()
    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't generate a response."

    return new Response(JSON.stringify({ message: aiResponse }), {
      headers: { "Content-Type": "application/json" },
    })
  } catch (error) {
    console.error("Chat API Error:", error)
    return new Response(JSON.stringify({ error: "Failed to process chat request" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}

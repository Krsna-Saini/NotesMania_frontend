export const generateChatTitle = async ({
  inputText,
}: {
  inputText: string;
}) => {
  if (!inputText?.trim()) return;


  const prompt = `Generate a short, relevant title (with a maximum character count of 30) for a chat with this user query: *${inputText}*`;

  try {

    const res = await fetch(`https://notes-mania-frontend.vercel.app/api/grok`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: prompt }),
    });

    if (!res.body) throw new Error("No response body");

    const reader = res.body.getReader();
    const decoder = new TextDecoder("utf-8");

    let accumulatedContent = "";
    let isFirstChunk = true;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      let chunk = decoder.decode(value, { stream: true });
      if (isFirstChunk) {
        chunk = chunk.replace(/^"/, "");
        isFirstChunk = false;
      }

      accumulatedContent += chunk;
    }
    accumulatedContent = accumulatedContent.replace(/"$/, "");
    return accumulatedContent
  } catch (error) {
    console.error("Error sending message:", error);
  }
}; 
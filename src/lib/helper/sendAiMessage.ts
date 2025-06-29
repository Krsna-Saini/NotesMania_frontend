import { AiInstructor } from "../utils";
import { store } from "@/state/store";
import {
  addMessage,
  updateLastMessage,
  setLoading,
  setNewChatId,
} from "@/state/Global/index";

interface Message {
  role: "user" | "assistant";
  content: string;
  selectedText?: string | null;
  pending?: boolean;
  error?: boolean;
}

interface MessageInput {
  role: "user" | "assistant";
  content: string;
  selectedText?: string | null;
  error?: boolean;
}


export const sendMessage = async ({
  inputText,
  selectedTextForQuery,
  chatId,
  appendMessage,
}: {
  inputText: string | undefined;
  selectedTextForQuery: string;
  chatId: string;
  appendMessage: (arg: { chatId: string; message: MessageInput }) => Promise<unknown>;
}) => {
  if (!inputText?.trim()) return;

  const dispatch = store.dispatch;

  const userMessage: Message = {
    role: "user",
    content: inputText,
    selectedText: selectedTextForQuery,
  };

  // saving user message
  dispatch(addMessage(userMessage));
  dispatch(setLoading(true));
  document.getElementById("targetDiv")?.scrollIntoView({ behavior: "smooth" });
  // build prompt
  const prompt = selectedTextForQuery.trim()
    ? `I am going to give you a statement or paragraph, and based on that, I'm going to ask a query. The paragraph is *${selectedTextForQuery}* and the query is *${inputText}*`
    : inputText;
  const InstructedText = AiInstructor + prompt;
  // saving user message
  await appendMessage({ chatId, message: userMessage });
  try {
    // —— REPLACED API CALL & STREAMING LOGIC STARTS HERE ——
    const res = await fetch(`https://notes-mania-frontend.vercel.app/api/grok`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: InstructedText }),
    });

    if (!res.body) throw new Error("No response body");

    const reader = res.body.getReader();
    const decoder = new TextDecoder("utf-8");

    const assistantMessage: Message = { role: "assistant", content: "", pending: true };
    dispatch(addMessage(assistantMessage));

    let accumulatedContent = "";
    let isFirstChunk = true;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      let chunk = decoder.decode(value, { stream: true });

      // strip leading quote on very first chunk
      if (isFirstChunk) {
        chunk = chunk.replace(/^"/, "");
        isFirstChunk = false;
      }

      accumulatedContent += chunk;
      dispatch(updateLastMessage({ content: accumulatedContent, pending: true }));
    }
    // strip trailing quote after the loop
    accumulatedContent = accumulatedContent.replace(/"$/, "");
    // —— REPLACED API CALL & STREAMING LOGIC ENDS HERE ——

    // handle empty or error
    if (!accumulatedContent.trim()) {
      dispatch(
        updateLastMessage({
          role: "assistant",
          content: "An error occurred while getting response",
          pending: false,
          error: true,
        })
      );
      await appendMessage({
        chatId,
        message: {
          role: "assistant",
          content: "An error occurred while getting response",
          error: true,
        },
      });
    } else {
      dispatch(updateLastMessage({ content: accumulatedContent, pending: false }));
      await appendMessage({
        chatId,
        message: { role: "assistant", content: accumulatedContent },
      });
    }
  } catch (error) {
    // error handling
    console.error("Error sending message:", error);
    dispatch(setNewChatId(""));
    dispatch(
      addMessage({
        role: "assistant",
        content: "An error occurred while getting response.",
        pending: false,
        error: true,
      })
    );
    await appendMessage({
      chatId,
      message: {
        role: "assistant",
        content: "An error occurred while getting response.",
        error: true,
      },
    });
  } finally {
    dispatch(setLoading(false));
  }
};

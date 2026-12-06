import "dotenv/config";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

import { chatWithAgent } from "./agent/agent.js";

// Check whether the API key exists
if (!process.env.GROQ_API_KEY) {
  console.error("Error: GROQ_API_KEY is missing in .env");
  process.exit(1);
}

// Create terminal input/output
const rl = readline.createInterface({
  input: stdin,
  output: stdout,
});

// Basic protection against explicit third-party requests.
// A real application must additionally authenticate users.
function isThirdPartyRequest(message) {
  const pattern =
    /\b(my friend|friend's|friends|someone else|another person|another person's|my brother|my sister|my colleague|on behalf of|not mine but)\b/i;

  return pattern.test(message);
}

// UI/UX for the chat
async function startChat() {
  console.log("\n==================================");
  console.log("       EVENT SUPPORT AI AGENT");
  console.log("==================================");

  console.log("Welcome! I can help with event joining emails.");
  console.log("Type /exit to end the conversation.\n");

  while (true) {
    const message = await rl.question("You: ");

    if (message.trim().toLowerCase() === "/exit") {
      console.log("\nThank you for using Event Support!");
      break;
    }

    if (!message.trim()) {
      continue;
    }

    // Block obvious requests involving someone else's registration
    if (isThirdPartyRequest(message)) {
      console.log(
        "\nAgent: I can only assist participants with their own registrations. Please ask the registered participant to contact us directly.\n",
      );
      continue;
    }

    try {
      console.log("\nAgent is thinking...\n");

      const response = await chatWithAgent(message);

      console.log("Agent:", response, "\n");
    } catch (error) {
      console.error("\nSomething went wrong:", error.message);
      console.log("Please try again.\n");
    }
  }

  rl.close();
}





startChat();

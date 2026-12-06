
# Event Support AI Agent

An AI-powered event support assistant built using JavaScript, Node.js and Groq LLM.

The agent helps event participants resolve issues related to missing joining emails through an interactive CLI.

## Features

- Conversational support using an LLM.
- Tool calling to execute predefined JavaScript functions.
- Registration lookup using email addresses.
- Joining email delivery status verification.
- Controlled joining email resend functionality.
- Prevention of duplicate resend attempts.
- Human support ticket escalation.
- JSON-based mock database.

## Tech Stack

- JavaScript (ES Modules)
- Node.js
- Groq API
- Groq SDK
- JSON for mock data storage

## Architecture

The application follows a tool-calling agent architecture:

1. User submits a query through the CLI.
2. The LLM interprets the request.
3. The LLM selects an appropriate tool.
4. The JavaScript function executes the requested operation.
5. The result is returned to the LLM.
6. The LLM generates a response.

## Project Structure

```text
event-support-agent/
├── agent/
├── tools/
├── data/
├── index.js
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd event-support-agent
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory.

Add your Groq API key:

```env
GROQ_API_KEY=your_api_key_here
```

### 4. Start the application

```bash
npm start
```

## Test Scenarios

The project includes a small mock registration database, so you can try these examples after starting the app:

Existing registration: rahul@gmail.com
Try "I haven't received my joining link."
The agent should find Rahul's registration and check the email status before suggesting the next step.

Another existing registration: priya@gmail.com
Try "Can you check my registration and email status?"
The agent should retrieve Priya's registration details and report the email status.

Non-existent registration: tahul@gmail.com or something like nonexistent@gmail.com
Try "I haven't received my joining link."
The agent should inform you that no registration was found for this email.

You can also try asking the agent to resend a joining email or escalate an issue to human support. Email sending is simulated using the local outbox.json file, and escalations are saved in support_tickets.json.


## Important Notes

- This project uses mock JSON data.
- Email sending is simulated using a local JSON outbox.
- The joining link is not returned in chatbot responses.
- A Groq API key is required to run the application.
- API usage is subject to the provider's applicable limits.

## Future Improvements

- Integrate a real email delivery service.
- Replace JSON storage with MongoDB or PostgreSQL.
- Implement conversation-level resend tracking.
- Add authentication and stronger authorization.
- Introduce persistent conversation history.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Get the current directory of this file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Locate our JSON files
const registrationsPath = path.join(__dirname, "../data/registrations.json");

const outboxPath = path.join(__dirname, "../data/outbox.json");

const ticketsPath = path.join(__dirname, "../data/support_tickets.json");

// Read JSON data
async function readJSON(filePath) {
  const data = await fs.readFile(filePath, "utf-8");
  return JSON.parse(data);
}

// Write JSON data
async function writeJSON(filePath, data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

// This set remembers which registrations have already
// been resent during the current application session.
const resendAttempted = new Set();

//Find registration using email
export async function find_registration({ email }) {
  const registrations = await readJSON(registrationsPath);

  const registration = registrations.find(
    (item) => item.email.toLowerCase() === email.trim().toLowerCase(),
  );

  if (!registration) {
    return {
      found: false,
      message: "No registration found for this email.",
    };
  }

  // Thisn is the security against never sending the joining link.
  return {
    found: true,
    registration_id: registration.registration_id,
    name: registration.name,
    email: registration.email,
  };
}

// Check joining email status
export async function check_email_status({ registration_id }) {
  const registrations = await readJSON(registrationsPath);

  const registration = registrations.find(
    (item) => item.registration_id === registration_id,
  );

  if (!registration) {
    return {
      success: false,
      message: "Registration not found.",
    };
  }

  return {
    success: true,
    registration_id,
    status: registration.email_status,
  };
}

//Resend joining link
export async function resend_joining_link({ registration_id }) {
  const registrations = await readJSON(registrationsPath);

  const registration = registrations.find(
    (item) => item.registration_id === registration_id,
  );

  if (!registration) {
    return {
      success: false,
      message: "Registration not found.",
    };
  }

  // Enforce one resend per registration per conversation rule
  if (resendAttempted.has(registration_id)) {
    return {
      success: false,
      message: "Resend limit reached for this conversation.",
    };
  }

  // Making sure there is a link available internally
  if (!registration.joining_link) {
    return {
      success: false,
      message: "Joining link is unavailable. Please contact support.",
    };
  }

  // Simulate sending the email.
  // The recipient is always read from the database.
  // The actual joining link is never returned or logged.
  const outbox = await readJSON(outboxPath);

  outbox.push({
    registration_id: registration.registration_id,
    recipient: registration.email,
    sent_at: new Date().toISOString(),
    status: "sent",
  });

  await writeJSON(outboxPath, outbox);

  resendAttempted.add(registration_id);

  console.log(`[EMAIL SERVICE] Joining email sent to ${registration.email}`);

  return {
    success: true,
    recipient: registration.email,
    message: "Joining email successfully resent to registered email address.",
  };
}

// Handing over to human support
export async function hand_over_to_human({ reason }) {
  const tickets = await readJSON(ticketsPath);

  const ticketId = `SUP${Date.now()}`;

  tickets.push({
    ticket_id: ticketId,
    reason,
    status: "open",
    created_at: new Date().toISOString(),
  });

  await writeJSON(ticketsPath, tickets);

  return {
    success: true,
    ticket_id: ticketId,
    message: "Issue successfully escalated to human support.",
  };
}

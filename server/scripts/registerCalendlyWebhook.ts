import axios from 'axios';

/**
 * Simple script to register a Calendly webhook subscription using a Personal Access Token.
 * Usage:
 *  - Set environment variables CALENDLY_PAT and WEBHOOK_URL (and optional CALENDLY_WEBHOOK_SECRET)
 *  - Run with: node dist/server/scripts/registerCalendlyWebhook.js OR tsx server/scripts/registerCalendlyWebhook.ts
 *
 * Important: keep your PAT secret and do NOT paste it into text chats.
 */

async function main() {
  const pat = process.env.CALENDLY_PAT;
  const webhookUrl = process.env.WEBHOOK_URL;
  const eventsEnv = process.env.WEBHOOK_EVENTS || 'invitee.created';
  const secret = process.env.CALENDLY_WEBHOOK_SECRET; // optional secret you want Calendly to send back as header

  if (!pat) {
    console.error('Missing CALENDLY_PAT in environment. Create a Personal Access Token in Calendly and set CALENDLY_PAT.');
    process.exit(1);
  }

  if (!webhookUrl) {
    console.error('Missing WEBHOOK_URL in environment. Set WEBHOOK_URL to the publicly reachable endpoint for webhooks (e.g. https://yourdomain.com/api/calendly/webhook).');
    process.exit(1);
  }

  const events = eventsEnv.split(',').map(s => s.trim()).filter(Boolean);

  const body: any = {
    url: webhookUrl,
    events,
    scope: 'user'
  };

  // Many Calendly webhook UIs allow adding custom headers; if you want Calendly to send a custom secret header
  // you can attach it via the Calendly dashboard or API if supported. Here we attach a metadata property when possible.
  if (secret) {
    // Some Calendly API versions accept a signing or metadata field; if not accepted the API will respond with an error.
    body.signing_key = secret;
  }

  try {
    console.log('Registering webhook at', webhookUrl, 'events:', events);

    const res = await axios.post('https://api.calendly.com/webhook_subscriptions', body, {
      headers: {
        Authorization: `Bearer ${pat}`,
        'Content-Type': 'application/json'
      },
      timeout: 15000
    });

    console.log('Calendly responded with status', res.status);
    console.log('Response data:', JSON.stringify(res.data, null, 2));
    console.log('If registration succeeded you should see the subscription id in the response.');
  } catch (err: any) {
    if (err.response) {
      console.error('Calendly API error:', err.response.status, err.response.data);
    } else {
      console.error('Request error:', err.message);
    }
    process.exit(2);
  }
}

if (require.main === module) {
  main();
}

export default main;

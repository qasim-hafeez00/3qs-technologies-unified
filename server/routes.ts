import express from "express";
import { createServer } from "http";
import { wordpressService } from "./services/wordpress";
import { databaseService } from "./services/database";
import { sendMail } from "./services/mailer";
import { insertContactSchema, insertFormSubmissionSchema, insertNewsletterSubscriptionSchema } from "../shared/schema";
import godaddyRoutes from "./routes/godaddy";

export async function registerRoutes(app: express.Express) {
  const server = createServer(app);

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "3QS Technologies API is running" });
  });

  // Dev proxy for WordPress REST API to avoid CORS during local development
  // Only used when client points to /wp-json/* (e.g., VITE_WORDPRESS_API_URL=/wp-json/wp/v2)
  app.use('/wp-json', async (req, res) => {
    try {
      const axios = (await import('axios')).default;
      const targetBase = 'https://3qstechnologies.com/blogs/wp-json';
      // Preserve path and query string after /wp-json
      const forwardPath = req.originalUrl.replace(/^\/wp-json/, '');
      const targetUrl = `${targetBase}${forwardPath}`;

      if (req.method.toUpperCase() !== 'GET') {
        // Forward as-is for non-GET if needed later
        const r = await axios.request({
          url: targetUrl,
          method: req.method as any,
          headers: { 'Content-Type': req.get('Content-Type') || 'application/json' },
          data: req.body,
          params: req.query,
          timeout: 20000,
        });
        res.status(r.status).set(r.headers).send(r.data);
      } else {
        const r = await axios.get(targetUrl, {
          params: req.query,
          timeout: 20000,
        });
        res.status(r.status).json(r.data);
      }
    } catch (err: any) {
      const status = err?.response?.status || 500;
      const detail = err?.response?.data || err?.message || 'Proxy error';
      console.error('WP dev proxy error:', detail);
      res.status(status).json({ error: 'WP proxy failed', detail });
    }
  });

  // GoDaddy Integration Routes
  app.use("/api/godaddy", godaddyRoutes);

  // Add more API routes here as needed
  app.get("/api/services", (req, res) => {
    res.json({
      services: [
        {
          id: 1,
          name: "Software Development",
          description: "Custom software solutions tailored to your business needs",
          icon: "/figmaAssets/group-9.png"
        },
        {
          id: 2,
          name: "Digital Marketing",
          description: "Strategic digital marketing to grow your online presence",
          icon: "/figmaAssets/group-9-1.png"
        }
      ]
    });
  });

  app.get("/api/industries", async (req, res) => {
    try {
      const industries = await databaseService.getIndustries();
      res.json({ industries });
    } catch (error) {
      console.error('Error fetching industries:', error);
      res.status(500).json({ error: 'Failed to fetch industries' });
    }
  });

  // WordPress CMS Integration Routes
  app.get("/api/wordpress/posts", async (req, res) => {
    try {
      const posts = await wordpressService.getPosts(req.query);
      res.json({ posts });
    } catch (error) {
      console.error('Error fetching WordPress posts:', error);
      res.status(500).json({ error: 'Failed to fetch WordPress posts' });
    }
  });

  app.get("/api/wordpress/posts/:id", async (req, res) => {
    try {
      const post = await wordpressService.getPost(parseInt(req.params.id));
      res.json({ post });
    } catch (error) {
      console.error('Error fetching WordPress post:', error);
      res.status(500).json({ error: 'Failed to fetch WordPress post' });
    }
  });

  app.get("/api/wordpress/pages", async (req, res) => {
    try {
      const pages = await wordpressService.getPages(req.query);
      res.json({ pages });
    } catch (error) {
      console.error('Error fetching WordPress pages:', error);
      res.status(500).json({ error: 'Failed to fetch WordPress pages' });
    }
  });

  app.get("/api/wordpress/categories", async (req, res) => {
    try {
      const categories = await wordpressService.getCategories(req.query);
      res.json({ categories });
    } catch (error) {
      console.error('Error fetching WordPress categories:', error);
      res.status(500).json({ error: 'Failed to fetch WordPress categories' });
    }
  });

  app.get("/api/wordpress/media", async (req, res) => {
    try {
      const media = await wordpressService.getMedia(req.query);
      res.json({ media });
    } catch (error) {
      console.error('Error fetching WordPress media:', error);
      res.status(500).json({ error: 'Failed to fetch WordPress media' });
    }
  });

  // Form Submission Routes
  app.post("/api/forms/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await databaseService.createContact(validatedData);
      
      // Also create a generic form submission
      await databaseService.createFormSubmission({
        formType: 'contact',
        formData: JSON.stringify(validatedData),
        ipAddress: req.ip,
        userAgent: req.get('User-Agent'),
        status: 'new'
      });

      res.json({ success: true, contact });
    } catch (error) {
      console.error('Error creating contact:', error);
      res.status(400).json({ error: 'Failed to create contact submission' });
    }
  });

  app.post("/api/forms/submission", async (req, res) => {
    try {
      const validatedData = insertFormSubmissionSchema.parse(req.body);
      const submission = await databaseService.createFormSubmission(validatedData);
      res.json({ success: true, submission });
    } catch (error) {
      console.error('Error creating form submission:', error);
      res.status(400).json({ error: 'Failed to create form submission' });
    }
  });

  app.post("/api/forms/newsletter", async (req, res) => {
    try {
      const validatedData = insertNewsletterSubscriptionSchema.parse(req.body);
      const subscription = await databaseService.createNewsletterSubscription(validatedData);
      
      // Also create a generic form submission
      await databaseService.createFormSubmission({
        formType: 'newsletter',
        formData: JSON.stringify(validatedData),
        ipAddress: req.ip,
        userAgent: req.get('User-Agent'),
        status: 'new'
      });

      res.json({ success: true, subscription });
    } catch (error) {
      console.error('Error creating newsletter subscription:', error);
      res.status(400).json({ error: 'Failed to create newsletter subscription' });
    }
  });

  // Calendly webhook endpoint
  // To secure: set a shared secret in your environment (e.g. CALENDLY_WEBHOOK_SECRET)
  // and configure Calendly to send the same secret in the `X-Calendly-Webhook-Secret` header.
  app.post('/api/calendly/webhook', express.json(), async (req, res) => {
    try {
      const secret = process.env.CALENDLY_WEBHOOK_SECRET;
      const incomingSecret = req.get('X-Calendly-Webhook-Secret') || req.get('x-calendly-webhook-secret');

      if (secret && incomingSecret !== secret) {
        console.warn('Invalid Calendly webhook secret');
        return res.status(401).json({ error: 'Invalid webhook secret' });
      }

      // Persist the raw Calendly payload as a form submission for later inspection
      const payload = req.body;

      // Save raw submission
      const submission = await databaseService.createFormSubmission({
        formType: 'calendly',
        formData: JSON.stringify(payload),
        ipAddress: req.ip,
        userAgent: req.get('User-Agent'),
        status: 'new'
      });

      // Try to extract invitee details from known Calendly webhook shapes
      // Calendly payloads vary; attempt several common locations
      const raw: any = payload;

      const tryPaths = [
        () => raw?.payload?.invitee,
        () => raw?.payload?.invitees?.[0],
        () => raw?.invitee,
        () => raw?.data?.invitee,
        () => raw?.data?.attributes?.invitee,
        () => raw?.payload?.invitation,
        () => raw?.payload?.person,
        () => raw?.payload?.payload?.invitee,
      ];

      let invitee: any = null;
      for (const get of tryPaths) {
        try {
          const v = get();
          if (v && (v.email || v.name || v.phone)) {
            invitee = v;
            break;
          }
        } catch (e) {
          // ignore
        }
      }

      // Fallbacks for email/name inside other shapes
      const email = invitee?.email || raw?.payload?.invitees?.[0]?.email || raw?.data?.attributes?.email || raw?.payload?.email;
      const name = invitee?.name || invitee?.full_name || raw?.payload?.invitees?.[0]?.name || raw?.data?.attributes?.name || raw?.payload?.name;
      const phone = invitee?.phone || invitee?.phone_number || raw?.payload?.invitees?.[0]?.phone || raw?.data?.attributes?.phone;
      const company = invitee?.company || invitee?.organization || raw?.data?.attributes?.organization || raw?.payload?.organization;

      // If we have at least an email, create a contact record so bookings appear in contacts
      if (email) {
        try {
          const contactData = {
            fullName: name || email,
            email: email,
            phoneNumber: phone || undefined,
            companyName: company || undefined,
            businessType: undefined,
            primaryNeed: undefined,
            message: `Calendly webhook: ${raw?.event || JSON.stringify(raw?.event_type || raw?.payload?.event) || 'invitee event'}`,
          };

          const contact = await databaseService.createContact(contactData as any);

          // Optionally update the form submission notes to reference the contact id
          await databaseService.updateFormSubmissionStatus(submission.id, 'new', `Linked contact:${contact.id}`);

          // Send notification email about the new Calendly booking
          try {
            await sendMail({
              to: process.env.NOTIFY_EMAIL || 'kasem@3qscpa.com',
              subject: `New Calendly booking: ${name || email}`,
              text: `New booking received from Calendly.\n\nName: ${name || ''}\nEmail: ${email || ''}\nPhone: ${phone || ''}\nCompany: ${company || ''}\n\nRaw payload saved as submission id ${submission.id}.`,
              html: `<p>New booking received from Calendly.</p><ul><li><strong>Name:</strong> ${name || ''}</li><li><strong>Email:</strong> ${email || ''}</li><li><strong>Phone:</strong> ${phone || ''}</li><li><strong>Company:</strong> ${company || ''}</li></ul><p>Raw payload saved as submission id ${submission.id}.</p>`
            });
          } catch (mailErr) {
            console.error('Error sending booking notification email:', mailErr);
          }
        } catch (err) {
          console.error('Error creating contact from Calendly webhook:', err);
        }
      }

      // Respond 200 quickly
      res.json({ success: true });
    } catch (error) {
      console.error('Error handling Calendly webhook:', error);
      res.status(500).json({ error: 'Failed to process webhook' });
    }
  });

  // Programmatic booking endpoint: create an invitee (booking) in Calendly
  // Expected body: { eventUri: string, name: string, email: string, phone?: string }
  app.post('/api/calendly/create-booking', express.json(), async (req, res) => {
    try {
      const pat = process.env.CALENDLY_PAT;
      if (!pat) return res.status(500).json({ error: 'CALENDLY_PAT not configured on server' });

      const { eventUri, name, email, phone } = req.body;
      if (!eventUri || !name || !email) {
        return res.status(400).json({ error: 'Missing required fields: eventUri, name, email' });
      }

      // Construct Calendly invitee create body.
      // Calendly expects an event URI (e.g. "https://api.calendly.com/scheduled_events/{id}") or event type URI depending on API.
      const inviteeBody: any = {
        // event: eventUri could be event type or scheduled event depending on API
        event: eventUri,
        email,
        name,
      };

      if (phone) inviteeBody.phone = phone;

      // Call Calendly API
      const axios = (await import('axios')).default;

      let response: any;
      try {
        if (typeof eventUri === 'string' && eventUri.includes('/scheduled_events/')) {
          // If caller passed a scheduled_event URI, use the scheduled_events/{id}/invitees endpoint
          const parts = eventUri.split('/');
          const scheduledId = parts[parts.length - 1];
          const url = `https://api.calendly.com/scheduled_events/${scheduledId}/invitees`;
          response = await axios.post(url, { data: { email, name, phone } }, {
            headers: { Authorization: `Bearer ${pat}`, 'Content-Type': 'application/json' },
            timeout: 15000
          });
        } else {
          response = await axios.post('https://api.calendly.com/invitees', { data: inviteeBody }, {
            headers: {
              Authorization: `Bearer ${pat}`,
              'Content-Type': 'application/json'
            },
            timeout: 15000
          });
        }
      } catch (err: any) {
        // rethrow so the outer catch logs a friendly message
        console.error('Error creating Calendly invitee:', err?.response?.data || err?.message || err);
        throw err;
      }

      console.log('Calendly create-booking response:', JSON.stringify(response.data));

      // Save the Calendly response as a form submission
      const saved = await databaseService.createFormSubmission({
        formType: 'calendly_programmatic',
        formData: JSON.stringify(response.data),
        ipAddress: req.ip,
        userAgent: req.get('User-Agent'),
        status: 'new'
      });

      // Optionally create a contact record as well
      try {
        await databaseService.createContact({
          fullName: name,
          email,
          phoneNumber: phone || undefined,
          companyName: undefined,
          businessType: undefined,
          primaryNeed: undefined,
          message: 'Programmatic Calendly booking created'
        } as any);
      } catch (err) {
        // Ignore contact creation errors but log
        console.error('Error creating contact for programmatic booking:', err);
      }

      // Send notification email for programmatic booking
      try {
        await sendMail({
          to: process.env.NOTIFY_EMAIL || 'kasem@3qscpa.com',
          subject: `Programmatic Calendly booking created: ${name}`,
          text: `A programmatic booking was created. Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCalendly response: ${JSON.stringify(response.data)}`
        });
      } catch (mailErr) {
        console.error('Error sending programmatic booking notification email:', mailErr);
      }

      res.json({ success: true, calendly: response.data, submission: saved });
    } catch (error: any) {
      console.error('Error creating Calendly invitee:', error?.response?.data || error.message);
      res.status(500).json({ error: 'Failed to create booking', detail: error?.response?.data || error?.message });
    }
  });

  // Diagnostic: list event types for the authenticated user (requires CALENDLY_PAT)
  // Calendly sometimes requires an explicit user or organization query; if the
  // direct call fails with that error, fetch /users/me and retry using the user
  // URI as a query parameter.
  app.get('/api/calendly/event-types', async (req, res) => {
    try {
      const pat = process.env.CALENDLY_PAT;
      if (!pat) return res.status(500).json({ error: 'CALENDLY_PAT not configured on server' });
      const axios = (await import('axios')).default;
      const headers = { Authorization: `Bearer ${pat}` };

      try {
        const response = await axios.get('https://api.calendly.com/event_types', {
          headers,
          timeout: 15000
        });
        return res.json(response.data);
      } catch (err: any) {
        const errData = err?.response?.data;
        console.error('Error fetching Calendly event types:', errData || err?.message);

        const needsUserOrOrg = errData && (
          (errData.title && /invalid argument/i.test(errData.title)) ||
          (Array.isArray(errData.details) && errData.details.some((d: any) => /user or organization must be filled/i.test(d.message || '')))
        );

        if (needsUserOrOrg) {
          try {
            const meResp = await axios.get('https://api.calendly.com/users/me', { headers, timeout: 15000 });
            // Calendly's users/me shape may vary; try common locations
            const userUri = meResp?.data?.resource?.uri || meResp?.data?.uri || meResp?.data?.user?.uri;
            if (userUri) {
              const rt = await axios.get(`https://api.calendly.com/event_types?user=${encodeURIComponent(userUri)}`, { headers, timeout: 15000 });
              return res.json(rt.data);
            }
          } catch (meErr: any) {
            console.error('Error fetching users/me for Calendly:', meErr?.response?.data || meErr?.message);
          }
        }

        return res.status(500).json({ error: 'Failed to fetch event types', detail: errData || err?.message });
      }
    } catch (err: any) {
      console.error('Unexpected error fetching Calendly event types:', err);
      res.status(500).json({ error: 'Failed to fetch event types', detail: err?.message });
    }
  });

  // Polling endpoint: fetch recent scheduled events and invitees from Calendly
  // This is an alternative to webhooks for environments where a public webhook URL
  // or tunneling is not available. It will create form submissions and contacts
  // for any new scheduled events/invitees it finds.
  app.post('/api/calendly/poll-scheduled-events', async (req, res) => {
    try {
      const pat = process.env.CALENDLY_PAT;
      if (!pat) return res.status(500).json({ error: 'CALENDLY_PAT not configured on server' });
      const axios = (await import('axios')).default;
      const headers = { Authorization: `Bearer ${pat}` };

      // 1) Get the authenticated user so we can scope scheduled events
      const me = await axios.get('https://api.calendly.com/users/me', { headers, timeout: 15000 });
      const userUri = me?.data?.resource?.uri || me?.data?.uri || me?.data?.user?.uri;
      if (!userUri) {
        return res.status(500).json({ error: 'Unable to determine Calendly user URI' });
      }

      // 2) Fetch recent scheduled events for the user
      const evRes = await axios.get(`https://api.calendly.com/scheduled_events?user=${encodeURIComponent(userUri)}&count=100`, { headers, timeout: 20000 });
      const events = evRes?.data?.collection || [];

      const created: Array<{ eventUri: string; inviteeEmail?: string; submissionId?: number }> = [];

  // Helper to check if an event/invitee is already saved
  // Some runtime envs caused the drizzle `.eq` call to fail; fetch all
  // submissions and filter in JS which is more robust here.
      let existingPollSubmissions: any[] = [];
      let useFileFallback = false;
      try {
        const allSubmissions = await databaseService.getFormSubmissions();
        existingPollSubmissions = allSubmissions.filter(s => s.formType === 'calendly_poll');
      } catch (dbErr) {
        console.warn('Database unavailable for poll dedupe; falling back to file store', dbErr?.message || dbErr);
        useFileFallback = true;
        const fileStore = (await import('./services/fileStore')).default;
        const items = await fileStore.readAllSubmissions();
        existingPollSubmissions = items.map((it: any) => ({ formData: JSON.stringify(it.data) }));
      }

      for (const ev of events) {
        const evUri = ev?.uri || ev?.resource?.uri;
        // Skip if we already have a submission referencing this event
  const alreadyEvent = existingPollSubmissions.find(s => s.formData && s.formData.includes(evUri));
        if (alreadyEvent) continue;

        // Try to get invitees for this scheduled event
        let invitees: any[] = [];
        try {
          // Attempt scheduled_events/{id}/invitees first
          const parts = (evUri || '').split('/');
          const id = parts[parts.length - 1];
          const invRes = await axios.get(`https://api.calendly.com/scheduled_events/${id}/invitees`, { headers, timeout: 15000 });
          invitees = invRes?.data?.collection || [];
        } catch (err) {
          try {
            // Fallback: query invitees endpoint by event
            const invRes2 = await axios.get(`https://api.calendly.com/invitees?event=${encodeURIComponent(evUri)}`, { headers, timeout: 15000 });
            invitees = invRes2?.data?.collection || [];
          } catch (err2) {
            // ignore invitee fetch errors for now — we'll still save the event payload
            console.error('Error fetching invitees for', evUri, err2?.response?.data || err2?.message || err2);
          }
        }

        if (invitees.length === 0) {
          // Save scheduled event even if no invitees found yet
          if (!useFileFallback) {
            const saved = await databaseService.createFormSubmission({
              formType: 'calendly_poll',
              formData: JSON.stringify({ scheduled_event: ev }),
              ipAddress: 'server',
              userAgent: 'calendly-poller',
              status: 'new'
            } as any);
            created.push({ eventUri: evUri, submissionId: saved.id });
          } else {
            const fileStore = (await import('./services/fileStore')).default;
            const out = await fileStore.appendSubmissionLine({ scheduled_event: ev });
            created.push({ eventUri: evUri, submissionPath: out.path });
          }
        } else {
          for (const inv of invitees) {
            const invEmail = inv?.email || inv?.resource?.email || inv?.email_address || inv?.attributes?.email;
            const invName = inv?.name || inv?.resource?.name || inv?.attributes?.name || inv?.full_name;
            const invPhone = inv?.phone || inv?.resource?.phone || inv?.attributes?.phone;

            // avoid duplicates: check if any existing submission references this invitee URI or email
            const exists = existingPollSubmissions.find(s => s.formData && (s.formData.includes(inv?.uri || '') || (invEmail && s.formData.includes(invEmail))));
            if (exists) continue;

            if (!useFileFallback) {
              const saved = await databaseService.createFormSubmission({
                formType: 'calendly_poll',
                formData: JSON.stringify({ scheduled_event: ev, invitee: inv }),
                ipAddress: 'server',
                userAgent: 'calendly-poller',
                status: 'new'
              } as any);

              // create contact if email present
              if (invEmail) {
                try {
                  await databaseService.createContact({
                    fullName: invName || invEmail,
                    email: invEmail,
                    phoneNumber: invPhone || undefined,
                    companyName: undefined,
                    businessType: undefined,
                    primaryNeed: undefined,
                    message: `Imported from Calendly scheduled event ${evUri}`
                  } as any);
                } catch (cErr) {
                  console.error('Error creating contact from poll invitee:', cErr || cErr?.message || cErr);
                }
              }

              created.push({ eventUri: evUri, inviteeEmail: invEmail, submissionId: saved.id });
            } else {
              const fileStore = (await import('./services/fileStore')).default;
              const out = await fileStore.appendSubmissionLine({ scheduled_event: ev, invitee: inv });
              created.push({ eventUri: evUri, inviteeEmail: invEmail, submissionPath: out.path });
            }
          }
        }
      }

      res.json({ success: true, created });
    } catch (error: any) {
      console.error('Error polling Calendly scheduled events:', error?.response?.data || error?.message || error);
      res.status(500).json({ error: 'Failed to poll scheduled events', detail: error?.response?.data || error?.message });
    }
  });

  // Admin routes for managing form submissions
  app.get("/api/admin/submissions", async (req, res) => {
    try {
      const formType = req.query.formType as string;
      const submissions = await databaseService.getFormSubmissions(formType);
      res.json({ submissions });
    } catch (error) {
      console.error('Error fetching form submissions:', error);
      res.status(500).json({ error: 'Failed to fetch form submissions' });
    }
  });

  app.get("/api/admin/submissions/:id", async (req, res) => {
    try {
      const submission = await databaseService.getFormSubmission(parseInt(req.params.id));
      if (!submission) {
        return res.status(404).json({ error: 'Form submission not found' });
      }
      res.json({ submission });
    } catch (error) {
      console.error('Error fetching form submission:', error);
      res.status(500).json({ error: 'Failed to fetch form submission' });
    }
  });

  app.put("/api/admin/submissions/:id/status", async (req, res) => {
    try {
      const { status, notes } = req.body;
      const submission = await databaseService.updateFormSubmissionStatus(
        parseInt(req.params.id),
        status,
        notes
      );
      
      if (!submission) {
        return res.status(404).json({ error: 'Form submission not found' });
      }
      
      res.json({ success: true, submission });
    } catch (error) {
      console.error('Error updating form submission:', error);
      res.status(500).json({ error: 'Failed to update form submission' });
    }
  });

  // Analytics routes
  app.get("/api/admin/analytics/submissions", async (req, res) => {
    try {
      const stats = await databaseService.getFormSubmissionStats();
      res.json({ stats });
    } catch (error) {
      console.error('Error fetching submission stats:', error);
      res.status(500).json({ error: 'Failed to fetch submission stats' });
    }
  });

  app.get("/api/admin/analytics/newsletter", async (req, res) => {
    try {
      const stats = await databaseService.getNewsletterStats();
      res.json({ stats });
    } catch (error) {
      console.error('Error fetching newsletter stats:', error);
      res.status(500).json({ error: 'Failed to fetch newsletter stats' });
    }
  });

  return server;
}

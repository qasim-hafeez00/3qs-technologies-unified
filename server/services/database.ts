import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { 
  contacts, 
  formSubmissions, 
  newsletterSubscriptions,
  services,
  industries,
  blogs,
  type InsertContact,
  type InsertFormSubmission,
  type InsertNewsletterSubscription,
  type InsertService,
  type InsertIndustry,
  type InsertBlog,
  type Contact,
  type FormSubmission,
  type NewsletterSubscription,
  type Service,
  type Industry,
  type Blog
} from '../../shared/schema';

// Database connection
const connectionString = process.env.DATABASE_URL || 'postgresql://username:password@localhost:5432/3qs_technologies';
const client = postgres(connectionString);
const db = drizzle(client);

export class DatabaseService {
  // Contact form submissions
  async createContact(contactData: InsertContact): Promise<Contact> {
    const [contact] = await db.insert(contacts).values(contactData).returning();
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return await db.select().from(contacts).orderBy(contacts.createdAt);
  }

  async getContact(id: number): Promise<Contact | null> {
    const [contact] = await db.select().from(contacts).where(contacts.id.eq(id));
    return contact || null;
  }

  // Generic form submissions
  async createFormSubmission(submissionData: InsertFormSubmission): Promise<FormSubmission> {
    const [submission] = await db.insert(formSubmissions).values(submissionData).returning();
    return submission;
  }

  async getFormSubmissions(formType?: string): Promise<FormSubmission[]> {
    let query = db.select().from(formSubmissions);
    
    if (formType) {
      query = query.where(formSubmissions.formType.eq(formType));
    }
    
    return await query.orderBy(formSubmissions.createdAt);
  }

  async getFormSubmission(id: number): Promise<FormSubmission | null> {
    const [submission] = await db.select().from(formSubmissions).where(formSubmissions.id.eq(id));
    return submission || null;
  }

  async updateFormSubmissionStatus(id: number, status: string, notes?: string): Promise<FormSubmission | null> {
    const [submission] = await db
      .update(formSubmissions)
      .set({ 
        status, 
        notes,
        updatedAt: new Date()
      })
      .where(formSubmissions.id.eq(id))
      .returning();
    
    return submission || null;
  }

  // Newsletter subscriptions
  async createNewsletterSubscription(subscriptionData: InsertNewsletterSubscription): Promise<NewsletterSubscription> {
    const [subscription] = await db.insert(newsletterSubscriptions).values(subscriptionData).returning();
    return subscription;
  }

  async getNewsletterSubscriptions(): Promise<NewsletterSubscription[]> {
    return await db.select().from(newsletterSubscriptions).where(newsletterSubscriptions.isActive.eq(true));
  }

  async unsubscribeNewsletter(email: string): Promise<NewsletterSubscription | null> {
    const [subscription] = await db
      .update(newsletterSubscriptions)
      .set({ 
        isActive: false,
        unsubscribedAt: new Date()
      })
      .where(newsletterSubscriptions.email.eq(email))
      .returning();
    
    return subscription || null;
  }

  // Services
  async createService(serviceData: InsertService): Promise<Service> {
    const [service] = await db.insert(services).values(serviceData).returning();
    return service;
  }

  async getServices(): Promise<Service[]> {
    return await db.select().from(services).where(services.isActive.eq(true));
  }

  async getService(id: number): Promise<Service | null> {
    const [service] = await db.select().from(services).where(services.id.eq(id));
    return service || null;
  }

  // Industries
  async createIndustry(industryData: InsertIndustry): Promise<Industry> {
    const [industry] = await db.insert(industries).values(industryData).returning();
    return industry;
  }

  async getIndustries(): Promise<Industry[]> {
    return await db.select().from(industries).where(industries.isActive.eq(true));
  }

  async getIndustry(id: number): Promise<Industry | null> {
    const [industry] = await db.select().from(industries).where(industries.id.eq(id));
    return industry || null;
  }

  // Blogs
  async createBlog(blogData: InsertBlog): Promise<Blog> {
    const [blog] = await db.insert(blogs).values(blogData).returning();
    return blog;
  }

  async getBlogs(): Promise<Blog[]> {
    return await db.select().from(blogs).where(blogs.isPublished.eq(true));
  }

  async getBlog(id: number): Promise<Blog | null> {
    const [blog] = await db.select().from(blogs).where(blogs.id.eq(id));
    return blog || null;
  }

  // Analytics and reporting
  async getFormSubmissionStats(): Promise<{
    total: number;
    byType: Record<string, number>;
    byStatus: Record<string, number>;
  }> {
    const submissions = await db.select().from(formSubmissions);
    
    const stats = {
      total: submissions.length,
      byType: {} as Record<string, number>,
      byStatus: {} as Record<string, number>,
    };

    submissions.forEach(submission => {
      stats.byType[submission.formType] = (stats.byType[submission.formType] || 0) + 1;
      stats.byStatus[submission.status] = (stats.byStatus[submission.status] || 0) + 1;
    });

    return stats;
  }

  async getNewsletterStats(): Promise<{
    total: number;
    active: number;
    inactive: number;
  }> {
    const subscriptions = await db.select().from(newsletterSubscriptions);
    
    return {
      total: subscriptions.length,
      active: subscriptions.filter(s => s.isActive).length,
      inactive: subscriptions.filter(s => !s.isActive).length,
    };
  }
}

export const databaseService = new DatabaseService();

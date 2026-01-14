import { getStripeSync, getUncachableStripeClient } from './stripeClient';
import { storage } from './storage';

export class WebhookHandlers {
  static async processWebhook(payload: Buffer, signature: string): Promise<void> {
    if (!Buffer.isBuffer(payload)) {
      throw new Error(
        'STRIPE WEBHOOK ERROR: Payload must be a Buffer. ' +
        'Received type: ' + typeof payload + '. ' +
        'This usually means express.json() parsed the body before reaching this handler. ' +
        'FIX: Ensure webhook route is registered BEFORE app.use(express.json()).'
      );
    }

    const sync = await getStripeSync();
    await sync.processWebhook(payload, signature);

    const stripe = await getUncachableStripeClient();
    const event = stripe.webhooks.constructEvent(
      payload,
      signature,
      await getWebhookSecret()
    );

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        const userId = session.metadata?.userId;
        const customerId = session.customer as string;
        const subscriptionId = session.subscription as string | null;

        if (userId) {
          await storage.updateUserStripeInfo(userId, {
            stripeCustomerId: customerId,
            ...(subscriptionId && { stripeSubscriptionId: subscriptionId }),
          });
          console.log(`[stripe] Updated user ${userId} with customer ${customerId}${subscriptionId ? ` and subscription ${subscriptionId}` : ''}`);
        }
        break;
      }

      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const subscription = event.data.object;
        const customerId = subscription.customer as string;
        
        const user = await findUserByStripeCustomerId(customerId);
        if (user) {
          await storage.updateUserStripeInfo(user.id, {
            stripeSubscriptionId: subscription.id,
          });
          console.log(`[stripe] Updated user ${user.id} subscription to ${subscription.id}`);
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object;
        const customerId = subscription.customer as string;
        
        const user = await findUserByStripeCustomerId(customerId);
        if (user) {
          await storage.updateUserStripeInfo(user.id, {
            stripeSubscriptionId: undefined,
          });
          console.log(`[stripe] Removed subscription from user ${user.id}`);
        }
        break;
      }
    }
  }
}

async function getWebhookSecret(): Promise<string> {
  const stripeSync = await getStripeSync();
  return stripeSync.getWebhookSecret?.() || process.env.STRIPE_WEBHOOK_SECRET || '';
}

async function findUserByStripeCustomerId(customerId: string) {
  const { db } = await import('./db');
  const { users } = await import('@shared/schema');
  const { eq } = await import('drizzle-orm');
  
  const [user] = await db.select().from(users).where(eq(users.stripeCustomerId, customerId));
  return user || null;
}

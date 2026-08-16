import { z } from 'zod';

export type PaymentProvider = 'STRIPE' | 'PAYSTACK' | 'FLUTTERWAVE';

export interface PaymentIntentOptions {
  amount: number;
  currency: string;
  email: string;
  metadata?: Record<string, string>;
  provider?: PaymentProvider; // Optional: Override region-based selection
}

export interface PaymentIntentResponse {
  provider: PaymentProvider;
  clientSecret: string;
  transactionReference: string;
}

export interface PaymentGateway {
  createPaymentIntent(options: PaymentIntentOptions): Promise<PaymentIntentResponse>;
  verifyWebhook(signature: string, payload: Buffer | string): Promise<boolean>;
}

// ---------------------------------------------------------
// Example Implementation for Stripe
// ---------------------------------------------------------
class StripeGateway implements PaymentGateway {
  async createPaymentIntent(options: PaymentIntentOptions): Promise<PaymentIntentResponse> {
    // 1. Initialize Stripe (e.g., using stripe node library)
    // 2. Call stripe.paymentIntents.create(...)
    return {
      provider: 'STRIPE',
      clientSecret: 'pi_test_secret_123',
      transactionReference: 'pi_test_123',
    };
  }

  async verifyWebhook(signature: string, payload: Buffer | string): Promise<boolean> {
    // Call stripe.webhooks.constructEvent(...)
    return true;
  }
}

class PaystackGateway implements PaymentGateway {
  async createPaymentIntent(options: PaymentIntentOptions): Promise<PaymentIntentResponse> {
    // Paystack usually returns an authorization_url and reference
    return {
      provider: 'PAYSTACK',
      clientSecret: 'auth_url_or_access_code',
      transactionReference: 'pstk_ref_123',
    };
  }

  async verifyWebhook(signature: string, payload: Buffer | string): Promise<boolean> {
    // Compare crypto.createHmac('sha512', secret).update(payload).digest('hex') == signature
    return true;
  }
}

// ---------------------------------------------------------
// Factory / Abstraction Layer
// ---------------------------------------------------------
export class PaymentOrchestrator {
  private getProvider(currency: string, requestedProvider?: PaymentProvider): PaymentGateway {
    // If a provider is explicitly requested, use it
    if (requestedProvider === 'STRIPE') return new StripeGateway();
    if (requestedProvider === 'PAYSTACK') return new PaystackGateway();

    // Automatic Routing based on region/currency
    if (currency === 'NGN' || currency === 'GHS' || currency === 'ZAR') {
      // Default to Paystack (or Flutterwave) for African regions
      return new PaystackGateway();
    }
    
    // Default to Stripe for USD, EUR, GBP, etc.
    return new StripeGateway();
  }

  public async processPayment(options: PaymentIntentOptions): Promise<PaymentIntentResponse> {
    const provider = this.getProvider(options.currency, options.provider);
    return provider.createPaymentIntent(options);
  }
}

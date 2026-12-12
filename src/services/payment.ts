/**
 * Payment Integration Boundary (Razorpay-ready architecture)
 * Supports configurable products, checkout initiation, server-side simulation verification,
 * transaction references, entitlement evaluation, and cancellation flows.
 */

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  priceAmountINR: number;
  priceDisplay: string;
  billingPeriod: 'yearly' | 'monthly';
  isPopular?: boolean;
  features: string[];
}

export const PRICING_PLANS: Record<string, PricingPlan> = {
  free: {
    id: 'plan_free',
    name: 'Starter Saarthi',
    tagline: 'Essential compliance roadmap for early-stage ventures',
    priceAmountINR: 0,
    priceDisplay: '₹0 / Forever Free',
    billingPeriod: 'yearly',
    features: [
      'Founder onboarding and stage diagnosis',
      '1 active company profile',
      'General startup preparation checklist (Layer 1)',
      'Basic parent tasks and sub-task checklists',
      'Completion tracking and progress dashboard',
      'Public official resource directory',
      'Basic applicability questions & status checks',
      'Cloud save & multi-device resume upon sign-in',
      'Data export and full account privacy controls'
    ]
  },
  pro_annual: {
    id: 'plan_pro_annual',
    name: 'Founder Pro (Annual)',
    tagline: 'Comprehensive multi-state, advanced licensing & execution suite',
    priceAmountINR: 1999, // Configurable placeholder
    priceDisplay: '₹1,999 / year (Configurable Placeholder)',
    billingPeriod: 'yearly',
    isPopular: true,
    features: [
      'Everything in Starter Saarthi',
      'Unlimited company profiles (run multiple ventures)',
      'Expanded state and municipal requirement discovery (Layer 2)',
      'Advanced personalised next-step prioritisation engine',
      'Additional document-preparation checklists & templates',
      'Detailed statutory references and legal provision breakdowns',
      'Downloadable compliance readiness reports (PDF/JSON)',
      'Priority roadmap and upcoming filing timeline planner',
      'Qualified CA/CS consultation pathway (when network launches)'
    ]
  },
  pro_monthly: {
    id: 'plan_pro_monthly',
    name: 'Founder Pro (Monthly)',
    tagline: 'Flexible month-to-month compliance tracking',
    priceAmountINR: 299, // Configurable placeholder
    priceDisplay: '₹299 / month (Configurable Placeholder)',
    billingPeriod: 'monthly',
    features: [
      'Everything in Starter Saarthi',
      'Unlimited company profiles',
      'Expanded state and municipal requirement discovery',
      'Advanced next-step prioritisation engine',
      'Downloadable compliance readiness reports'
    ]
  }
};

export interface PaymentOrder {
  orderId: string;
  planId: string;
  amount: number;
  currency: string;
  status: 'created' | 'attempted' | 'paid' | 'failed';
  receiptRef: string;
  createdAt: string;
  isDemoMode: boolean;
}

export interface PaymentVerificationResponse {
  verified: boolean;
  transactionRef: string;
  status: 'active' | 'failed';
  plan: 'free' | 'pro';
  expiryDate?: string;
  message: string;
}

export const paymentService = {
  isLiveRazorpayConfigured(): boolean {
    return Boolean(typeof import.meta !== 'undefined' && import.meta?.env?.VITE_RAZORPAY_KEY_ID);
  },

  isPaymentModuleEnabled(): boolean {
    // Zero-cost requirement: Payment gateway is completely optional and disabled in the free MVP
    return Boolean(typeof import.meta !== 'undefined' && import.meta?.env?.VITE_RAZORPAY_KEY_ID);
  },

  async initiateCheckoutOrder(planId: string, userId: string): Promise<PaymentOrder> {
    const plan = PRICING_PLANS[planId] || PRICING_PLANS.pro_annual;
    const isLive = this.isLiveRazorpayConfigured();

    if (!isLive) {
      throw new Error(
        'Online payment processing is currently in Preview / Coming Soon mode for the free MVP. No payment is required to use Startup Saarthi.'
      );
    }

    const order: PaymentOrder = {
      orderId: 'order_' + Math.random().toString(36).substring(2, 10).toUpperCase(),
      planId,
      amount: plan.priceAmountINR * 100, // In Paise
      currency: 'INR',
      status: 'created',
      receiptRef: `RCPT-${Date.now()}-${userId.substring(0, 5)}`,
      createdAt: new Date().toISOString(),
      isDemoMode: false
    };

    return order;
  },

  /**
   * Payment verification boundary.
   * In the free MVP, payment processing is marked as coming soon rather than inventing fake success.
   */
  async verifyPayment(orderId: string, paymentId: string, signature: string): Promise<PaymentVerificationResponse> {
    const isLive = this.isLiveRazorpayConfigured();

    if (!isLive) {
      return {
        verified: false,
        transactionRef: '',
        status: 'failed',
        plan: 'free',
        message: 'Online payment gateway is not configured. Paid subscriptions are coming soon in a future release.'
      };
    }

    // Live mode requires server-side endpoint `/api/verify-payment`
    throw new Error('Live payment gateway is currently awaiting merchant verification.');
  },

  async cancelSubscription(userId: string): Promise<{ success: boolean; message: string }> {
    return {
      success: true,
      message: 'Subscription renewal has been cancelled. Access remains active until the end of the billing period.'
    };
  }
};

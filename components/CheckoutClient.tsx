'use client';

import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useEffect, useState } from 'react';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setSubmitting(true);
    setError(null);

    const { error: stripeError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
      },
    });

    if (stripeError) {
      setError(stripeError.message || 'Payment failed. Please try again.');
    }
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-red-400 text-sm">
          {error}
        </div>
      )}
      <button
        type="submit"
        disabled={!stripe || !elements || submitting}
        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:shadow-green-500/25 text-lg"
      >
        {submitting ? 'Processing...' : 'Pay $25'}
      </button>
    </form>
  );
}

export default function CheckoutClient() {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/stripe/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: 25 }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setClientSecret(data.clientSecret);
        }
      })
      .catch(() => setError('Failed to initialize payment. Please try again.'));
  }, []);

  if (error) {
    return (
      <div className="glass rounded-2xl p-8 max-w-md mx-auto text-center">
        <div className="text-5xl mb-4">⚠️</div>
        <h3 className="text-xl font-bold mb-2">Payment Error</h3>
        <p className="text-muted text-sm">{error}</p>
        <a
          href="/"
          className="inline-block mt-6 text-accent hover:text-accent-light text-sm font-medium transition-colors"
        >
          ← Back to Portfolio
        </a>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="glass rounded-2xl p-8 max-w-md mx-auto text-center">
        <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-muted">Loading payment form...</p>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl p-8 max-w-md mx-auto">
      <Elements
        stripe={stripePromise}
        options={{
          clientSecret,
          appearance: {
            theme: 'night',
            variables: {
              colorPrimary: '#6366f1',
              colorBackground: '#1e293b',
              colorText: '#ffffff',
              colorTextSecondary: '#94a3b8',
              borderRadius: '12px',
              colorDanger: '#ef4444',
            },
          },
        }}
      >
        <PaymentForm />
      </Elements>
    </div>
  );
}

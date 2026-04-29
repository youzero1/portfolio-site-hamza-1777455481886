import CheckoutClient from '@/components/CheckoutClient';

export const metadata = {
  title: 'Checkout — Hire Alex Chen | $25',
  description: 'Complete your payment to hire Alex Chen for your project.',
};

export default function CheckoutPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-24">
      <div className="w-full max-w-lg">
        <div className="text-center mb-10">
          <a href="/" className="text-2xl font-bold text-gradient inline-block mb-8">
            {'<Dev />'}
          </a>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Hire <span className="text-gradient">Alex Chen</span>
          </h1>
          <p className="text-muted">
            Complete your payment to get started on your project.
          </p>

          <div className="glass rounded-2xl p-6 mt-8 mb-8">
            <div className="flex items-center justify-between">
              <div className="text-left">
                <p className="font-medium">Freelance Consultation</p>
                <p className="text-muted text-sm">1-hour consultation session</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gradient">$25</p>
                <p className="text-muted text-xs">one-time</p>
              </div>
            </div>
          </div>
        </div>

        <CheckoutClient />

        <div className="text-center mt-8">
          <a
            href="/"
            className="text-muted hover:text-white text-sm transition-colors"
          >
            ← Back to Portfolio
          </a>
        </div>
      </div>
    </main>
  );
}

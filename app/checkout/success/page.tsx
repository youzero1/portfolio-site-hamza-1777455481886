import Link from 'next/link';

export const metadata = {
  title: 'Payment Successful!',
  description: 'Your payment was successful. Thank you for hiring Alex Chen.',
};

export default function CheckoutSuccessPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-24">
      <div className="glass rounded-2xl p-12 max-w-md mx-auto text-center">
        <div className="text-7xl mb-6">🎉</div>
        <h1 className="text-3xl font-bold mb-3">
          Payment <span className="text-gradient">Successful!</span>
        </h1>
        <p className="text-muted mb-2">
          Thank you for your payment. I&apos;ll be in touch shortly to get started on your project.
        </p>
        <p className="text-muted text-sm mb-8">
          You should receive a confirmation email with the details.
        </p>
        <Link
          href="/"
          className="inline-block bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:shadow-accent/25"
        >
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}

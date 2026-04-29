'use client';

import { useRouter } from 'next/navigation';

export default function HireButton({ className }: { className?: string }) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push('/checkout')}
      className={className || 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white px-8 py-4 rounded-xl text-lg font-medium transition-all duration-200 hover:shadow-lg hover:shadow-green-500/25'}
    >
      💼 Hire Me — $25
    </button>
  );
}

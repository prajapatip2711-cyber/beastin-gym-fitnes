import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BeastIn Gym & Fitness | Best Gym in Surat',
  description: 'Premium strength, fitness and personal training at BeastIn Gym & Fitness, Surat.',
  keywords: ['Gym Surat', 'Best Gym Surat', 'Personal Trainer Surat', 'Weight Loss Surat'],
  openGraph: { title: 'BeastIn Gym & Fitness', description: 'Train Like a Beast. Become Your Strongest Self.' }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

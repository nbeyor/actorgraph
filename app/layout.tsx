import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html><body><main className="max-w-5xl mx-auto p-6"><header className="mb-6 flex gap-4"><Link href="/">ActorGraph</Link><Link href="/new">Create actor</Link></header>{children}</main></body></html>;
}

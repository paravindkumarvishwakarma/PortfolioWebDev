import type { Metadata } from 'next';
import './globals.css';

const url = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: 'Paravind Kumar Vishwakarma | AI & Python',
  description: 'Portfolio of Paravind Kumar Vishwakarma, an aspiring AI engineer and Python developer based in Mumbai.',
  openGraph: { title: 'Paravind Kumar Vishwakarma | AI & Python', description: 'Building intelligent systems. Solving real-world problems.', type: 'website', images: [`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/portrait.png`] },
  twitter: { card: 'summary_large_image' },
};
export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: 'Paravind Kumar Vishwakarma', jobTitle: 'Aspiring AI Engineer', address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressCountry: 'IN' }, sameAs: ['https://github.com/paravindkumarvishwakarma', 'https://www.linkedin.com/in/paravind-kumar-vishwakarma'] };
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('portfolio-theme')||'dark'}catch(e){}"}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(person)}} /></head><body>{children}</body></html>;
}

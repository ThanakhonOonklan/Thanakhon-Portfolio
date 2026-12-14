import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Technical Projects | Thanakhon Oonklan',
  description: 'A complete collection of technical projects by Thanakhon Oonklan — web applications, IoT systems, and engineering work.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    type: 'website',
    url: '/projects',
    title: 'Technical Projects | Thanakhon Oonklan',
    description: 'A complete collection of technical projects by Thanakhon Oonklan — web applications, IoT systems, and engineering work.',
    images: [{ url: '/images/profile/profile-3.jpg', width: 600, height: 800, alt: 'Thanakhon Oonklan' }],
  },
  twitter: { card: 'summary_large_image' },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

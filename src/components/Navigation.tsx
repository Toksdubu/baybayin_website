'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/learn', label: 'Learn' },
    { href: '/game', label: 'Game' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      bottom: '2rem',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 50,
      background: 'var(--card-bg)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      border: '1px solid var(--border-color)',
      boxShadow: '0 10px 40px 0 var(--shadow-color)',
      borderRadius: '99px',
      padding: '0.5rem',
      display: 'flex',
      gap: '0.5rem',
    }}>
      {links.map(({ href, label }) => {
        const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
        
        return (
          <Link
            key={href}
            href={href}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '99px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '1.1rem',
              transition: 'all 0.3s ease',
              color: isActive ? 'white' : 'var(--text-main)',
              background: isActive ? 'linear-gradient(135deg, var(--pastel-blue), var(--pastel-purple))' : 'transparent',
              boxShadow: isActive ? '0 4px 15px rgba(161, 201, 241, 0.4)' : 'none',
            }}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

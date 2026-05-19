'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Dashboard', href: '/', icon: 'dashboard' },
  { name: 'Clients', href: '/clients', icon: 'devices' },
  { name: 'Recon', href: '/recon', icon: 'radar' },
  { name: 'Attacks', href: '/attacks', icon: 'security' },
  { name: 'Rogue AP', href: '/rogue', icon: 'wifi_tethering' },
  { name: 'MITM', href: '/mitm', icon: 'settings_ethernet' },
  { name: 'Logs', href: '/logs', icon: 'list_alt' },
  { name: 'Settings', href: '/settings', icon: 'settings' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <h1>Beryl Pineapple</h1>
      </div>
      <ul>
        {navItems.map(item => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`flex items-center gap-2 ${pathname === item.href ? 'active' : ''}`}
            >
              <span className="material-icons">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

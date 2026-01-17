import { Link, NavLink } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { Button } from './ui/button';

export default function Navbar() {
    const navLinks = [
        { name: 'Tools', path: '/tools' },
        { name: 'Practice', path: '/practice' },
        { name: 'Events', path: '/events' },
        { name: 'Job Board', path: '/job-board' },
        { name: 'Points', path: '/points' },
        { name: 'Blog', path: '/' },
    ];

    return (
        <nav className="flex items-center justify-between px-10 py-4 bg-white border-b sticky top-0 z-50">
            {/* Left: Logo */}
            <Link to="/" className="flex items-center gap-3">
                <div className="bg-primary p-2 rounded-lg">
                    <Icon icon="mdi:school" className="text-white text-2xl" />
                </div>
                <span className="font-bold text-xl tracking-tight text-foreground uppercase">CA Monk</span>
            </Link>

            {/* Center: Links */}
            <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                    <NavLink
                        key={link.name}
                        to={link.path}
                        className={({ isActive }) =>
                            `text-sm font-medium transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-muted-foreground'
                            }`
                        }
                    >
                        {link.name}
                    </NavLink>
                ))}
            </div>

            {/* Right: Profile */}
            <div className="flex items-center gap-4">
                <Button variant="default" className="bg-primary hover:bg-primary/90 rounded-xl px-6">
                    Profile
                </Button>
            </div>
        </nav>
    );
}

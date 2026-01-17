import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

export default function Footer() {
    return (
        <footer className="bg-[#0B0D17] text-white py-16 px-10">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                {/* Brand Section */}
                <div className="space-y-6">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="bg-white p-2 rounded-lg">
                            <Icon icon="mdi:school" className="text-black text-xl" />
                        </div>
                        <span className="font-bold text-xl tracking-tighter uppercase">CA Monk</span>
                    </Link>
                    <p className="text-gray-400 text-xs leading-relaxed max-w-[240px]">
                        Empowering the next generation of financial leaders with tools, community, and knowledge.
                    </p>
                </div>

                {/* Resources */}
                <div className="space-y-6">
                    <h4 className="font-bold text-xs uppercase tracking-widest text-gray-500">Resources</h4>
                    <ul className="space-y-3 text-xs font-medium">
                        <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
                        <li><Link to="/webinars" className="hover:text-primary transition-colors">Webinars</Link></li>
                        <li><Link to="/case-studies" className="hover:text-primary transition-colors">Case Studies</Link></li>
                    </ul>
                </div>

                {/* Platform */}
                <div className="space-y-6">
                    <h4 className="font-bold text-xs uppercase tracking-widest text-gray-500">Platform</h4>
                    <ul className="space-y-3 text-xs font-medium">
                        <li><Link to="/job-board" className="hover:text-primary transition-colors">Job Board</Link></li>
                        <li><Link to="/practice-tests" className="hover:text-primary transition-colors">Practice Tests</Link></li>
                        <li><Link to="/mentorship" className="hover:text-primary transition-colors">Mentorship</Link></li>
                    </ul>
                </div>

                {/* Connect */}
                <div className="space-y-6">
                    <h4 className="font-bold text-xs uppercase tracking-widest text-gray-500">Connect</h4>
                    <ul className="space-y-3 text-xs font-medium">
                        <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto border-t border-gray-800 mt-16 pt-8 flex md:flex-row flex-col justify-between items-center gap-4 text-[10px] text-gray-500 font-medium">
                <p>© {new Date().getFullYear()} CA Monk. All rights reserved.</p>
                <div className="flex gap-6">
                    <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                    <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}

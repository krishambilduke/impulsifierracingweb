import Link from "next/link";
import Logo from "./Logo";

const footerLinks = {
    navigation: [
        { name: "About", href: "/about" },
        { name: "Team", href: "/team" },
        { name: "Gallery", href: "/gallery" },
        { name: "Events", href: "/events" },
    ],
    resources: [
        { name: "Technology", href: "/technology" },
        { name: "Updates", href: "/updates" },
        { name: "Press Kit", href: "/press" },
        { name: "Sponsors", href: "/sponsors" },
    ],
    legal: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Cookie Policy", href: "/cookies" },
    ],
    social: [
        { name: "Instagram", href: "https://www.instagram.com/impulsifierracing?utm_source=qr&igsh=dDNoMHVlODA3N3lt" },
        { name: "LinkedIn", href: "https://www.linkedin.com/company/impulsifier-racing/" },
    ],
};

export default function Footer() {
    return (
        <footer className="w-full bg-[var(--theme-bg)] border-t border-white/5">
            {/* Main Footer Content */}
            <div className="w-full px-8 sm:px-10 lg:px-12 xl:px-20 py-12 md:py-20">
                <div className="max-w-[1600px] mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 md:gap-12 lg:gap-8">

                        {/* Brand Column - Takes 2 columns on desktop */}
                        <div className="lg:col-span-2 text-center md:text-left">
                            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
                                <Logo className="w-10 h-10" />
                                <div className="flex flex-col">
                                    <span className="text-white font-bold text-xl tracking-wider">IMPULSIFIER</span>
                                    <span className="text-[var(--accent)] text-xs tracking-[0.3em] uppercase">Racing</span>
                                </div>
                            </Link>
                            <p className="text-white/60 text-sm max-w-sm mx-auto md:mx-0" style={{ lineHeight: '2.0', marginBottom: '48px' }}>
                                Pushing the limits of speed and engineering excellence. Join us on our journey to racing glory.
                            </p>

                            {/* Newsletter */}
                            <div className="max-w-sm mx-auto md:mx-0">
                                <p className="text-white text-sm font-medium" style={{ marginBottom: '16px' }}>Subscribe to our newsletter</p>
                                <div className="flex flex-col sm:flex-row gap-2">
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="flex-1 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[rgba(var(--accent-rgb),0.5)] transition-colors"
                                        style={{ padding: '12px 16px' }}
                                    />
                                    <button
                                        className="bg-[var(--accent)] text-[var(--theme-contrast)] font-medium rounded-lg hover:bg-[var(--accent-hover)] transition-colors flex-shrink-0"
                                        style={{ padding: '12px 24px', fontSize: '14px', whiteSpace: 'nowrap' }}
                                    >
                                        Subscribe
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Navigation */}
                        <div className="text-center md:text-left">
                            <h4 className="text-white font-semibold mb-4 md:mb-6">Navigation</h4>
                            <ul className="space-y-2 md:space-y-3">
                                {footerLinks.navigation.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-white/60 hover:text-[var(--accent)] transition-colors text-sm"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Resources */}
                        <div className="text-center md:text-left">
                            <h4 className="text-white font-semibold mb-4 md:mb-6">Resources</h4>
                            <ul className="space-y-2 md:space-y-3">
                                {footerLinks.resources.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-white/60 hover:text-[var(--accent)] transition-colors text-sm"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal */}
                        <div className="text-center md:text-left">
                            <h4 className="text-white font-semibold mb-4 md:mb-6">Legal</h4>
                            <ul className="space-y-2 md:space-y-3">
                                {footerLinks.legal.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-white/60 hover:text-[var(--accent)] transition-colors text-sm"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Follow Us */}
                        <div className="text-center md:text-left">
                            <h4 className="text-white font-semibold mb-4 md:mb-6">Follow Us</h4>
                            <ul className="space-y-2 md:space-y-3">
                                {footerLinks.social.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white/60 hover:text-[var(--accent)] transition-colors text-sm"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            {/* Contact */}
                            <div className="mt-6 md:mt-8">
                                <p className="text-white/40 text-xs uppercase tracking-wider mb-2 md:mb-3">Contact</p>
                                <a href="mailto:hello@impulsifier.com" className="text-white/60 hover:text-[var(--accent)] transition-colors text-sm block">
                                    hello@impulsifier.com
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar - Full Width */}
            <div className="w-full border-t border-white/5">
                <div className="w-full px-8 sm:px-10 lg:px-12 xl:px-20 py-6">
                    <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-center items-center gap-4">
                        <p className="text-white/40 text-sm text-center">
                            © {new Date().getFullYear()} Impulsifier Racing. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

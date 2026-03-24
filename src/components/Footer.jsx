import React from 'react';
import {
	Dumbbell,
	Instagram,
	Twitter,
	Youtube,
	Facebook,
	MapPin,
	Mail,
	Phone
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
	return (
		<footer className="footer">
			{/* Top decorative gradient bar */}
			<div className="footer-top-bar" />

			<div className="container">
				<div className="footer-grid">
					{/* Brand */}
					<div className="footer-brand">
						<a href="#" className="logo mb-4">
							<Dumbbell className="logo-icon" />
							<span>
								FIT<span className="text-neon">INDIA</span>
							</span>
						</a>
						<p className="footer-desc">
							India's premier fitness destination. We forge strength, character, and
							unbreakable mindsets — one rep at a time.
						</p>
						<div className="social-links">
							{[
								{
									href: 'https://instagram.com',
									icon: <Instagram size={18} />,
									label: 'Instagram'
								},
								{
									href: 'https://youtube.com',
									icon: <Youtube size={18} />,
									label: 'YouTube'
								},
								{
									href: 'https://facebook.com',
									icon: <Facebook size={18} />,
									label: 'Facebook'
								},
								{
									href: 'https://twitter.com',
									icon: <Twitter size={18} />,
									label: 'Twitter'
								}
							].map((s) => (
								<a
									key={s.label}
									href={s.href}
									className="footer-social"
									target="_blank"
									rel="noopener noreferrer"
									aria-label={s.label}
								>
									{s.icon}
								</a>
							))}
						</div>
					</div>

					{/* Quick Links */}
					<div className="footer-links">
						<h3>Navigate</h3>
						<ul>
							{[
								{ label: 'About Us', href: '#about' },
								{ label: 'Programs', href: '#programs' },
								{ label: 'Trainers', href: '#trainers' },
								{ label: 'Success Stories', href: '#testimonials' },
								{ label: 'Pricing', href: '#join' },
								{ label: 'Contact', href: '#contact' }
							].map((l) => (
								<li key={l.href}>
									<a href={l.href}>{l.label}</a>
								</li>
							))}
						</ul>
					</div>

					{/* Programs */}
					<div className="footer-links">
						<h3>Programs</h3>
						<ul>
							{[
								'Mass Builder',
								'Iron Core',
								'The Shred',
								'Power Surge',
								'Precision'
							].map((p) => (
								<li key={p}>
									<a href="#programs">{p}</a>
								</li>
							))}
						</ul>
					</div>

					{/* Contact */}
					<div className="footer-contact">
						<h3>Contact Us</h3>
						<ul>
							<li>
								<MapPin size={16} className="text-neon" /> 42, Iron Street, Koramangala,
								Bengaluru 560034
							</li>
							<li>
								<Phone size={16} className="text-neon" /> +91 98765 43210
							</li>
							<li>
								<Mail size={16} className="text-neon" /> join@fitindia.com
							</li>
						</ul>

						<div className="footer-hours">
							<p className="hours-title">Opening Hours</p>
							<p>Mon – Sat: 5:00 AM – 11:00 PM</p>
							<p>Sunday: 6:00 AM – 9:00 PM</p>
						</div>
					</div>
				</div>

				<div className="footer-bottom">
					<p>
						© {new Date().getFullYear()} FitIndia. All rights reserved. Built with 💪
						in India.
					</p>
					<div className="footer-legal">
						<a href="#">Privacy Policy</a>
						<a href="#">Terms of Use</a>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;

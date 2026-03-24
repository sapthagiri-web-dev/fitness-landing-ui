import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import { motion } from 'framer-motion';
import './Navbar.css';

const navLinks = [
	{ label: 'About', href: '#about' },
	{ label: 'Programs', href: '#programs' },
	{ label: 'Trainers', href: '#trainers' },
	{ label: 'Reviews', href: '#testimonials' },
	{ label: 'Contact', href: '#contact' }
];

const Navbar = () => {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [activeSection, setActiveSection] = useState('');

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 50);

			// Active section detection
			const sections = navLinks.map((l) => document.querySelector(l.href));
			let current = '';
			sections.forEach((sec) => {
				if (!sec) return;
				const top = sec.getBoundingClientRect().top;
				if (top <= 120) current = '#' + sec.id;
			});
			setActiveSection(current);
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	return (
		<nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
			<div className="container nav-content">
				<a href="#" className="logo">
					<Dumbbell className="logo-icon" />
					<span>
						FIT<span className="text-neon">INDIA</span>
					</span>
				</a>

				<div className="nav-links desktop-only">
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className={`nav-link ${activeSection === link.href ? 'active' : ''}`}
						>
							{link.label}
							{activeSection === link.href && (
								<motion.span className="nav-indicator" layoutId="nav-indicator" />
							)}
						</a>
					))}
				</div>

				<div className="nav-actions desktop-only">
					<a href="#join" className="btn-primary">
						Join Now
					</a>
				</div>

				<button
					className="mobile-menu-btn mobile-only"
					onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
					aria-label="Toggle menu"
				>
					{isMobileMenuOpen ? <X /> : <Menu />}
				</button>
			</div>

			{isMobileMenuOpen && (
				<motion.div
					className="mobile-menu"
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
				>
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							onClick={() => setIsMobileMenuOpen(false)}
						>
							{link.label}
						</a>
					))}
					<a
						href="#join"
						className="btn-primary"
						onClick={() => setIsMobileMenuOpen(false)}
					>
						Join Now
					</a>
				</motion.div>
			)}
		</nav>
	);
};

export default Navbar;

import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 50);
		};
		window.addEventListener('scroll', handleScroll);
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
					<a href="#about" className="nav-link">
						About
					</a>
					<a href="#programs" className="nav-link">
						Programs
					</a>
					<a href="#trainers" className="nav-link">
						Trainers
					</a>
					<a href="#testimonials" className="nav-link">
						Reviews
					</a>
				</div>

				<div className="nav-actions desktop-only">
					<a href="#join" className="btn-primary">
						Join Now
					</a>
				</div>

				<button
					className="mobile-menu-btn mobile-only"
					onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
				>
					{isMobileMenuOpen ? <X /> : <Menu />}
				</button>
			</div>

			{/* Mobile Menu */}
			{isMobileMenuOpen && (
				<motion.div
					className="mobile-menu"
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
				>
					<a href="#about" onClick={() => setIsMobileMenuOpen(false)}>
						About
					</a>
					<a href="#programs" onClick={() => setIsMobileMenuOpen(false)}>
						Programs
					</a>
					<a href="#trainers" onClick={() => setIsMobileMenuOpen(false)}>
						Trainers
					</a>
					<a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)}>
						Reviews
					</a>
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

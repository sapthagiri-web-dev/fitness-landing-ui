import React from 'react';
import {
	Dumbbell,
	Instagram,
	Twitter,
	Youtube,
	MapPin,
	Mail,
	Phone
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
	return (
		<footer className="footer">
			<div className="container">
				<div className="footer-grid">
					<div className="footer-brand">
						<a href="#" className="logo mb-4">
							<Dumbbell className="logo-icon" />
							<span>
								FIT<span className="text-neon">INDIA</span>
							</span>
						</a>
						<p className="footer-desc">
							India's premier fitness destination. We build strength, character, and
							unbreakable mindsets.
						</p>
						<div className="social-links">
							<a href="#" className="footer-social">
								<Instagram size={20} />
							</a>
							<a href="#" className="footer-social">
								<Twitter size={20} />
							</a>
							<a href="#" className="footer-social">
								<Youtube size={20} />
							</a>
						</div>
					</div>

					<div className="footer-links">
						<h3>Quick Links</h3>
						<ul>
							<li>
								<a href="#about">About Us</a>
							</li>
							<li>
								<a href="#programs">Programs</a>
							</li>
							<li>
								<a href="#trainers">Trainers</a>
							</li>
							<li>
								<a href="#testimonials">Success Stories</a>
							</li>
						</ul>
					</div>

					<div className="footer-contact">
						<h3>Contact Us</h3>
						<ul>
							<li>
								<MapPin size={18} className="text-neon" /> 123 Fitness St, Mumbai, India
								400001
							</li>
							<li>
								<Phone size={18} className="text-neon" /> +91 98765 43210
							</li>
							<li>
								<Mail size={18} className="text-neon" /> join@fitindia.com
							</li>
						</ul>
					</div>
				</div>

				<div className="footer-bottom">
					<p>&copy; {new Date().getFullYear()} FitIndia. All rights reserved.</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;

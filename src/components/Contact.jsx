import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const info = [
	{
		icon: <MapPin size={20} />,
		label: 'Location',
		value: '42, Iron Street, Koramangala, Bengaluru – 560034'
	},
	{ icon: <Phone size={20} />, label: 'Phone', value: '+91 98765 43210' },
	{ icon: <Mail size={20} />, label: 'Email', value: 'join@fitindia.com' },
	{
		icon: <Clock size={20} />,
		label: 'Hours',
		value: 'Mon–Sat 5AM–11PM · Sun 6AM–9PM'
	}
];

const Contact = () => (
	<section id="contact" className="contact section-padding">
		<div className="container">
			<motion.div
				className="text-center"
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.6 }}
				style={{ marginBottom: '4rem' }}
			>
				<p className="programs-eyebrow">FIND US</p>
				<h2 className="section-title">
					Visit the <span className="text-neon">Iron House</span>
				</h2>
				<p className="section-subtitle">
					Walk in. Walk out stronger. Every single time.
				</p>
			</motion.div>

			<div className="contact-grid">
				{/* Info cards */}
				<div className="contact-info">
					{info.map((item, i) => (
						<motion.div
							key={i}
							className="contact-card"
							initial={{ opacity: 0, x: -30 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: i * 0.1 }}
						>
							<div className="contact-icon">{item.icon}</div>
							<div>
								<p className="contact-label">{item.label}</p>
								<p className="contact-value">{item.value}</p>
							</div>
						</motion.div>
					))}
				</div>

				{/* Map embed */}
				<motion.div
					className="map-wrapper"
					initial={{ opacity: 0, scale: 0.96 }}
					whileInView={{ opacity: 1, scale: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.7 }}
				>
					<iframe
						title="Gym Location"
						src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5956!2d77.6245!3d12.9352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1440c01f7bbd%3A0x3bae1440c01f7bbd!2sKoramangala%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1711295834"
						width="100%"
						height="100%"
						style={{ border: 0 }}
						allowFullScreen=""
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
					/>
					<div className="map-overlay-label">
						<MapPin size={16} /> Iron House Gym, Koramangala
					</div>
				</motion.div>
			</div>
		</div>
	</section>
);

export default Contact;

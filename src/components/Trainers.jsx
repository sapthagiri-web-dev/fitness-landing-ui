import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter } from 'lucide-react';
import './Trainers.css';

const Trainers = () => {
	const trainers = [
		{
			name: 'Vikram Singh',
			role: 'Head Coach',
			image: '/images/alora-griffiths-JNeYWQncbj8-unsplash.jpg'
		},
		{
			name: 'Aisha Sharma',
			role: 'Mobility & Core',
			image: '/images/anastase-maragos-4dlhin0ghOk-unsplash.jpg'
		},
		{
			name: 'Rahul Verma',
			role: 'Strength & Conditioning',
			image: '/images/anastase-maragos-9dzWZQWZMdE-unsplash.jpg'
		}
	];

	return (
		<section id="trainers" className="trainers section-padding">
			<div className="container">
				<motion.div
					className="text-center"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
				>
					<h2 className="section-title">
						Meet The <span className="text-neon">Experts</span>
					</h2>
					<p className="section-subtitle">
						Learn from India's finest fitness professionals.
					</p>
				</motion.div>

				<div className="trainers-grid">
					{trainers.map((trainer, index) => (
						<motion.div
							key={index}
							className="trainer-card"
							initial={{ opacity: 0, y: 50 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6, delay: index * 0.2 }}
						>
							<div className="trainer-img-container">
								<img src={trainer.image} alt={trainer.name} className="trainer-img" />
								<div className="trainer-socials">
									<a href="#" className="social-icon">
										<Instagram size={20} />
									</a>
									<a href="#" className="social-icon">
										<Twitter size={20} />
									</a>
								</div>
							</div>
							<div className="trainer-info">
								<h3>{trainer.name}</h3>
								<p className="text-neon">{trainer.role}</p>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Trainers;

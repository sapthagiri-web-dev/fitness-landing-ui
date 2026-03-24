import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Award, Star } from 'lucide-react';
import './Trainers.css';

const trainers = [
	{
		name: 'Vikram Singh',
		role: 'Head Coach',
		cert: 'NSCA-CSCS Certified',
		exp: '12 Years',
		clients: '500+',
		spec: 'Powerlifting & Hypertrophy',
		image: '/images/alora-griffiths-JNeYWQncbj8-unsplash.jpg',
		instagram: '#',
		twitter: '#',
		bio: 'Former national-level powerlifter. Specialises in extreme mass building and competition prep. His athletes win.'
	},
	{
		name: 'Aisha Sharma',
		role: 'Mobility & Core Coach',
		cert: 'ACE & FMS Certified',
		exp: '8 Years',
		clients: '300+',
		spec: 'Functional Movement & Yoga',
		image: '/images/anastase-maragos-4dlhin0ghOk-unsplash.jpg',
		instagram: '#',
		twitter: '#',
		bio: 'Movement specialist and injury prevention expert. She has rehabilitated over 200 chronic pain clients.'
	},
	{
		name: 'Rahul Verma',
		role: 'Strength & Conditioning',
		cert: 'ACSM Certified',
		exp: '10 Years',
		clients: '450+',
		spec: 'Athletic Performance & HIIT',
		image: '/images/anastase-maragos-9dzWZQWZMdE-unsplash.jpg',
		instagram: '#',
		twitter: '#',
		bio: 'Trained athletes from IPL cricketers to Olympic hopefuls. His conditioning protocols are relentless.'
	}
];

const Trainers = () => (
	<section id="trainers" className="trainers section-padding">
		<div className="container">
			<motion.div
				className="text-center"
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.6 }}
				style={{ marginBottom: '5rem' }}
			>
				<p className="programs-eyebrow">YOUR COACHES</p>
				<h2 className="section-title">
					Meet The <span className="text-neon">Experts</span>
				</h2>
				<p className="section-subtitle">
					Learn from India's finest fitness professionals.
				</p>
			</motion.div>

			<div className="trainers-grid">
				{trainers.map((trainer, i) => (
					<motion.div
						key={i}
						className="flip-card"
						initial={{ opacity: 0, y: 50 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: i * 0.15 }}
					>
						<div className="flip-inner">
							{/* FRONT */}
							<div className="flip-front">
								<img
									src={trainer.image}
									alt={trainer.name}
									className="trainer-img"
									loading="lazy"
									decoding="async"
								/>
								<div className="flip-front-overlay" />
								<div className="flip-front-info">
									<h3>{trainer.name}</h3>
									<p className="text-neon">{trainer.role}</p>
									<p className="flip-hint">Hover to learn more →</p>
								</div>
							</div>

							{/* BACK */}
							<div className="flip-back">
								<div className="flip-back-header">
									<div className="flip-avatar">
										<img src={trainer.image} alt={trainer.name} />
									</div>
									<div>
										<h3>{trainer.name}</h3>
										<p className="text-neon">{trainer.role}</p>
									</div>
								</div>

								<p className="flip-bio">{trainer.bio}</p>

								<div className="flip-stats">
									<div className="flip-stat">
										<Award size={14} className="text-neon" />
										<span>{trainer.exp} Exp.</span>
									</div>
									<div className="flip-stat">
										<Star size={14} className="text-neon" />
										<span>{trainer.clients} Clients</span>
									</div>
								</div>

								<div className="flip-cert">{trainer.cert}</div>
								<div className="flip-spec">🎯 {trainer.spec}</div>

								<div className="trainer-socials">
									<a href={trainer.instagram} className="social-icon">
										<Instagram size={16} />
									</a>
									<a href={trainer.twitter} className="social-icon">
										<Twitter size={16} />
									</a>
								</div>
							</div>
						</div>
					</motion.div>
				))}
			</div>
		</div>
	</section>
);

export default Trainers;

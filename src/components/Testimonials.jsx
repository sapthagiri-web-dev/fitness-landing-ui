import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
	const reviews = [
		{
			name: 'Arjun K.',
			text:
				"The hypertrophic program completely changed my physique. In 6 months, I packed on 8kg of lean mass. The trainers here don't mess around.",
			role: 'Member since 2023'
		},
		{
			name: 'Priya M.',
			text:
				"I used to hate the gym. The energy here is different. It's raw, it's intense, but it's incredibly welcoming. Best decision of my life.",
			role: 'Member since 2024'
		},
		{
			name: 'Siddharth R.',
			text:
				'World-class equipment and ironclad community. If you are serious about your fitness goals in India, this is the only place to be.',
			role: 'Member since 2022'
		}
	];

	return (
		<section id="testimonials" className="testimonials section-padding">
			<div className="container">
				<motion.div
					className="text-center"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
				>
					<h2 className="section-title">
						Success <span className="text-neon">Stories</span>
					</h2>
					<p className="section-subtitle">Real results from real athletes.</p>
				</motion.div>

				<div className="testimonials-grid">
					{reviews.map((review, idx) => (
						<motion.div
							key={idx}
							className="testimonial-card"
							initial={{ opacity: 0, scale: 0.9 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: idx * 0.2 }}
						>
							<Quote className="quote-icon" size={40} />
							<p className="testimonial-text">"{review.text}"</p>
							<div className="testimonial-author">
								<div className="author-info">
									<h4>{review.name}</h4>
									<span>{review.role}</span>
								</div>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Testimonials;

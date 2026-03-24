import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './About.css';

const About = () => {
	const containerRef = useRef(null);

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ['start center', 'end center']
	});

	const op1 = useTransform(scrollYProgress, [0, 0.2], [0.1, 1]);
	const op2 = useTransform(scrollYProgress, [0.2, 0.4], [0.1, 1]);
	const op3 = useTransform(scrollYProgress, [0.4, 0.6], [0.1, 1]);
	const op4 = useTransform(scrollYProgress, [0.6, 0.8], [0.1, 1]);

	return (
		<section ref={containerRef} id="about" className="about-scrub-section">
			<div className="container about-grid">
				<div className="about-visual">
					<div className="sticky-img-container">
						<img
							src="/images/luke-witter-k47w6BeapCs-unsplash.jpg"
							alt="Iron Ethos Bodybuilding"
							className="about-image"
						/>
						<div className="about-img-overlay"></div>
					</div>
				</div>

				<div className="about-text-content">
					<h2 className="section-title text-neon about-label">The Iron Ethos</h2>

					<div className="scrub-text-container">
						<motion.p style={{ opacity: op1 }} className="scrub-line">
							We don't just build bodies. We forge iron mindsets.
						</motion.p>
						<motion.p style={{ opacity: op2 }} className="scrub-line">
							Data-driven routines tailored for maximum hypertrophy. No guesswork. Just
							science and sweat.
						</motion.p>
						<motion.p style={{ opacity: op3 }} className="scrub-line">
							An atmosphere designed to pull the absolute best out of you. High octane,
							low distraction.
						</motion.p>
						<motion.p style={{ opacity: op4 }} className="scrub-line text-neon">
							Leave your ego at the door. Bring your absolute best.
						</motion.p>
					</div>
				</div>
			</div>
		</section>
	);
};

export default About;

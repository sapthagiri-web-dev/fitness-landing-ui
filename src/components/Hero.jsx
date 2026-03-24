import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Particles from './Particles';
import ScrambleText from './ScrambleText';
import './Hero.css';

const Hero = () => {
	const containerRef = useRef(null);

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ['start start', 'end start']
	});

	const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
	const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
	const yText = useTransform(scrollYProgress, [0, 1], ['0%', '150%']);
	const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

	return (
		<section ref={containerRef} className="hero">
			<motion.div className="hero-bg" style={{ y: yBg, scale: scaleBg }}>
				<div className="hero-overlay"></div>
				<img
					src="/images/charles-gaudreault-xXofYCc3hqc-unsplash.jpg"
					alt="Male Bodybuilder Heavy Lifting"
					className="hero-image"
				/>
			</motion.div>

			{/* Floating gold particles over the hero */}
			<Particles count={45} />

			<div className="container hero-content-wrapper">
				<motion.div
					className="hero-content"
					style={{ y: yText, opacity: opacityText }}
				>
					<div className="text-mask">
						<motion.h1
							initial={{ y: '100%' }}
							animate={{ y: '0%' }}
							transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.0 }}
						>
							Conquer
						</motion.h1>
					</div>
					<br />
					<div className="text-mask">
						<motion.h1
							className="text-neon"
							initial={{ y: '100%' }}
							animate={{ y: '0%' }}
							transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.1 }}
						>
							The Iron
						</motion.h1>
					</div>

					<motion.p
						className="hero-subtitle"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, delay: 1.6 }}
					>
						Leave humanity behind. Forge a legacy built on sweat, blood, and
						relentless discipline inside India's most hardcore training sanctuary.
					</motion.p>

					<motion.div
						className="hero-actions"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, delay: 1.8 }}
					>
						<a href="#join" className="btn-primary">
							Join The Legacy <ArrowRight size={20} />
						</a>
					</motion.div>
				</motion.div>
			</div>
			<div className="hero-bottom-fade"></div>
		</section>
	);
};

export default Hero;

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Particles from './Particles';
import './VideoReel.css';

// Use local images as cinematic filmstrip frames
const frames = [
	'/images/edgar-chaparro-sHfo3WOgGTU-unsplash.jpg',
	'/images/jakob-owens-qkQwDvRqQY8-unsplash.jpg',
	'/images/alora-griffiths-JNeYWQncbj8-unsplash.jpg',
	'/images/total-shape-wXBK9JrM0iU-unsplash.jpg',
	'/images/luke-witter-k47w6BeapCs-unsplash.jpg',
	'/images/anastase-maragos-fG0p4Qh_aWI-unsplash.jpg'
];

const VideoReel = () => {
	const ref = useRef(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ['start end', 'end start']
	});

	// Drive the filmstrip horizontally via scroll
	const x = useTransform(scrollYProgress, [0, 1], ['0%', '-55%']);

	return (
		<section ref={ref} className="video-reel">
			<Particles count={30} />

			{/* Ambient gradient overlay */}
			<div className="reel-overlay" />

			{/* Central copy */}
			<div className="reel-text">
				<motion.p
					className="reel-eyebrow"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
				>
					⚡ THE IRON CULTURE
				</motion.p>
				<motion.h2
					className="reel-headline"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.7, delay: 0.1 }}
				>
					This Is What
					<br />
					<span className="text-neon">Dedication</span> Looks Like
				</motion.h2>
			</div>

			{/* Scrolling filmstrip */}
			<div className="reel-track-wrapper">
				<motion.div className="reel-track" style={{ x }}>
					{[...frames, ...frames].map((src, i) => (
						<div key={i} className="reel-frame">
							<img src={src} alt="Gym atmosphere" loading="lazy" decoding="async" />
						</div>
					))}
				</motion.div>
			</div>

			{/* Film perforations decoration */}
			<div className="reel-perf top" />
			<div className="reel-perf bottom" />
		</section>
	);
};

export default VideoReel;

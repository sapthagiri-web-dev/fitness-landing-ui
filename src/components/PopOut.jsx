import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './PopOut.css';

const PopOut = () => {
	const containerRef = useRef(null);

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ['start end', 'end start']
	});

	const yElement = useTransform(scrollYProgress, [0, 1], ['15%', '-25%']);
	const rotateElement = useTransform(scrollYProgress, [0, 1], [-4, 4]);

	return (
		<section ref={containerRef} className="popout-section">
			<div className="container popout-grid">
				{/* Left: Dramatic athlete photo that "pops out" */}
				<div className="popout-visual">
					<motion.div
						className="popout-img-wrapper"
						style={{ y: yElement, rotate: rotateElement }}
					>
						<img
							src="/images/edgar-chaparro-sHfo3WOgGTU-unsplash.jpg"
							alt="Fitness Athlete"
							className="overlapping-img"
						/>
					</motion.div>
				</div>

				{/* Right: Blocky highlighted text matching Merrell reference */}
				<div className="popout-content">
					<div className="popout-header">+ DOMINATE THE WEIGHTS</div>
					<div className="block-highlight">
						<h2>THE QUINTESSENCE OF</h2>
					</div>
					<div className="block-highlight accent">
						<h2>RAW PERFORMANCE</h2>
					</div>

					<p className="popout-desc">
						The Iron Regime represents the evolution of excellence in strength
						training, featuring a new design, raw power, and exceptional grip on
						reality. This sanctuary redefines indoor lifting standards, ensuring
						complete confidence in your equipment, no matter the weight on the bar.
					</p>
				</div>
			</div>
		</section>
	);
};

export default PopOut;

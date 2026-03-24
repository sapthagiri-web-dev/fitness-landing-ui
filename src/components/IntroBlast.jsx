import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './IntroBlast.css';

const images = [
	'/images/aaron-brogden-9y4MaTz2Js0-unsplash.jpg',
	'/images/alora-griffiths-JNeYWQncbj8-unsplash.jpg',
	'/images/anastase-maragos-4dlhin0ghOk-unsplash.jpg',
	'/images/anastase-maragos-9dzWZQWZMdE-unsplash.jpg',
	'/images/anastase-maragos-fG0p4Qh_aWI-unsplash.jpg'
];

const IntroBlast = ({ onComplete }) => {
	const [index, setIndex] = useState(0);

	useEffect(() => {
		if (index < images.length) {
			const timer = setTimeout(() => {
				setIndex(index + 1);
			}, 500);
			return () => clearTimeout(timer);
		} else {
			setTimeout(onComplete, 800);
		}
	}, [index, onComplete]);

	if (index >= images.length) {
		return (
			<motion.div
				className="intro-overlay"
				initial={{ opacity: 1 }}
				animate={{ opacity: 0, scale: 1.1 }}
				transition={{ duration: 1.0, ease: 'easeInOut' }}
			/>
		);
	}

	return (
		<div className="intro-overlay">
			<AnimatePresence>
				<motion.img
					key={index}
					src={images[index]}
					alt="Blast Loader"
					className="blast-image"
					initial={{ scale: 0.95, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					exit={{ scale: 1.05, opacity: 0 }}
					transition={{ duration: 0.45, ease: 'easeInOut' }}
				/>
			</AnimatePresence>
			<div className="blast-text-wrapper">
				<h1 className="blast-text">IGNITE</h1>
			</div>
		</div>
	);
};

export default IntroBlast;

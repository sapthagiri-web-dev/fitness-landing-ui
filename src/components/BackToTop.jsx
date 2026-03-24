import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './BackToTop.css';

const BackToTop = () => {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.5);
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const scrollUp = () => window.scrollTo({ top: 0, behavior: 'smooth' });

	return (
		<AnimatePresence>
			{visible && (
				<motion.button
					className="back-to-top"
					onClick={scrollUp}
					initial={{ opacity: 0, y: 20, scale: 0.8 }}
					animate={{ opacity: 1, y: 0, scale: 1 }}
					exit={{ opacity: 0, y: 20, scale: 0.8 }}
					transition={{ type: 'spring', stiffness: 260, damping: 20 }}
					whileHover={{ scale: 1.1 }}
					whileTap={{ scale: 0.95 }}
					aria-label="Back to top"
				>
					↑
				</motion.button>
			)}
		</AnimatePresence>
	);
};

export default BackToTop;

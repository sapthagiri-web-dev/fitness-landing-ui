import React, { useEffect, useState } from 'react';
import './ScrollProgress.css';

const ScrollProgress = () => {
	const [progress, setProgress] = useState(0);

	useEffect(() => {
		const onScroll = () => {
			const el = document.documentElement;
			const scrolled = el.scrollTop / (el.scrollHeight - el.clientHeight);
			setProgress(Math.min(scrolled * 100, 100));
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<div className="scroll-progress-bar" style={{ width: `${progress}%` }} />
	);
};

export default ScrollProgress;

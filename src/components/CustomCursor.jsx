import React, { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
	const dotRef = useRef(null);
	const ringRef = useRef(null);
	const [clicking, setClicking] = useState(false);

	useEffect(() => {
		let rafId;
		let mx = -100,
			my = -100;
		let rx = -100,
			ry = -100;

		const onMove = (e) => {
			mx = e.clientX;
			my = e.clientY;
		};

		const animate = () => {
			// Dot snaps instantly
			if (dotRef.current) {
				dotRef.current.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
			}
			// Ring lags behind (lerp)
			rx += (mx - rx) * 0.12;
			ry += (my - ry) * 0.12;
			if (ringRef.current) {
				ringRef.current.style.transform = `translate(${rx - 20}px, ${ry - 20}px)`;
			}
			rafId = requestAnimationFrame(animate);
		};

		window.addEventListener('mousemove', onMove);
		const down = () => setClicking(true);
		const up = () => setClicking(false);
		window.addEventListener('mousedown', down);
		window.addEventListener('mouseup', up);
		rafId = requestAnimationFrame(animate);

		return () => {
			window.removeEventListener('mousemove', onMove);
			window.removeEventListener('mousedown', down);
			window.removeEventListener('mouseup', up);
			cancelAnimationFrame(rafId);
		};
	}, []);

	return (
		<>
			<div ref={dotRef} className="cursor-dot" />
			<div ref={ringRef} className={`cursor-ring ${clicking ? 'clicking' : ''}`} />
		</>
	);
};

export default CustomCursor;

import React, { useEffect, useRef } from 'react';
import './Particles.css';

const Particles = ({ count = 40 }) => {
	const canvasRef = useRef(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const ctx = canvas.getContext('2d');
		let animId;
		let particles = [];

		const resize = () => {
			canvas.width = canvas.offsetWidth;
			canvas.height = canvas.offsetHeight;
		};

		const spawn = () => {
			const x = Math.random() * canvas.width;
			return {
				x,
				y: canvas.height + 10,
				r: Math.random() * 1.5 + 0.5,
				speed: Math.random() * 0.6 + 0.2,
				opacity: Math.random() * 0.5 + 0.1,
				drift: (Math.random() - 0.5) * 0.3
			};
		};

		resize();
		window.addEventListener('resize', resize);
		particles = Array.from({ length: count }, spawn);

		const draw = () => {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			particles.forEach((p, i) => {
				ctx.beginPath();
				ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(255, 174, 0, ${p.opacity})`;
				ctx.shadowBlur = 6;
				ctx.shadowColor = 'rgba(255, 174, 0, 0.8)';
				ctx.fill();

				p.y -= p.speed;
				p.x += p.drift;
				p.opacity -= 0.0008;

				if (p.y < -10 || p.opacity <= 0) particles[i] = spawn();
			});
			animId = requestAnimationFrame(draw);
		};

		draw();
		return () => {
			cancelAnimationFrame(animId);
			window.removeEventListener('resize', resize);
		};
	}, [count]);

	return <canvas ref={canvasRef} className="particles-canvas" />;
};

export default Particles;

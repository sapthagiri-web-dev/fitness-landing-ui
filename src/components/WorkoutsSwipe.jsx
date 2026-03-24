import React, { useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import './WorkoutsSwipe.css';

const cards = [
	{
		image: '/images/jakob-owens-qkQwDvRqQY8-unsplash.jpg',
		label: 'HYPERTROPHY'
	},
	{
		image: '/images/anastase-maragos-4dlhin0ghOk-unsplash.jpg',
		label: 'STRENGTH'
	},
	{ image: '/images/alora-griffiths-JNeYWQncbj8-unsplash.jpg', label: 'POWER' },
	{
		image: '/images/anastase-maragos-9dzWZQWZMdE-unsplash.jpg',
		label: 'ENDURANCE'
	},
	{
		image: '/images/anastase-maragos-fG0p4Qh_aWI-unsplash.jpg',
		label: 'CONDITIONING'
	},
	{
		image: '/images/anastase-maragos-jzP8_Rg6aVU-unsplash.jpg',
		label: 'MOBILITY'
	},
	{
		image: '/images/arthur-edelmans-qfjuh4OLdxw-unsplash.jpg',
		label: 'FLEXIBILITY'
	},
	{
		image: '/images/charles-gaudreault-xXofYCc3hqc-unsplash.jpg',
		label: 'RECOVERY'
	},
	{ image: '/images/edgar-chaparro-sHfo3WOgGTU-unsplash.jpg', label: 'AGILITY' },
	{ image: '/images/total-shape-wXBK9JrM0iU-unsplash.jpg', label: 'SHRED' },
	{ image: '/images/omid-armin-Wo7OTDRS2Io-unsplash.jpg', label: 'CORE' },
	{ image: '/images/aaron-brogden-9y4MaTz2Js0-unsplash.jpg', label: 'CARDIO' }
];

const SpotlightCard = ({ card, trackRef }) => {
	const cardRef = useRef(null);
	const controls = useAnimation();

	useEffect(() => {
		const track = trackRef.current;
		if (!track || !cardRef.current) return;

		const handleScroll = () => {
			const trackRect = track.getBoundingClientRect();
			const cardRect = cardRef.current.getBoundingClientRect();

			// Distance of card center from track center
			const trackCenter = trackRect.left + trackRect.width / 2;
			const cardCenter = cardRect.left + cardRect.width / 2;
			const distance = Math.abs(trackCenter - cardCenter);
			const maxDist = trackRect.width / 2;

			// Normalize 0 (center) → 1 (edge)
			const t = Math.min(distance / maxDist, 1);

			// Scale: 0.75 at edges → 1.45 at dead center (big dramatic pop)
			const scale = 0.75 + (1 - t) * 0.7;
			// Lift: cards float up to -50px when centered
			const y = t * 30;
			const opacity = 0.35 + (1 - t) * 0.65;
			const zIndex = Math.round((1 - t) * 20);

			controls.set({ scale, y, opacity, zIndex });
		};

		track.addEventListener('scroll', handleScroll, { passive: true });
		handleScroll(); // Run once on mount
		return () => track.removeEventListener('scroll', handleScroll);
	}, [controls, trackRef]);

	return (
		<motion.div
			ref={cardRef}
			className="carousel-card"
			animate={controls}
			initial={{ scale: 0.75, opacity: 0.35, y: 30 }}
			transition={{ type: 'spring', stiffness: 180, damping: 22 }}
		>
			<div className="carousel-img-wrapper">
				<img src={card.image} alt={card.label} loading="lazy" decoding="async" />
				<div className="carousel-img-overlay" />
			</div>
			<div className="carousel-label">{card.label}</div>
		</motion.div>
	);
};

const WorkoutsSwipe = () => {
	const trackRef = useRef(null);

	// Auto-scroll left to right, then loop
	useEffect(() => {
		const track = trackRef.current;
		if (!track) return;

		let animId;
		let speed = 1.2; // px per frame

		const step = () => {
			if (!track) return;
			track.scrollLeft += speed;
			// When we reach halfway (cloned run), jump back to start for seamless loop
			if (track.scrollLeft >= track.scrollWidth / 2) {
				track.scrollLeft = 0;
			}
			animId = requestAnimationFrame(step);
		};

		animId = requestAnimationFrame(step);

		// Pause on hover
		const pause = () => {
			speed = 0;
		};
		const resume = () => {
			speed = 1.2;
		};
		track.addEventListener('mouseenter', pause);
		track.addEventListener('mouseleave', resume);

		return () => {
			cancelAnimationFrame(animId);
			track.removeEventListener('mouseenter', pause);
			track.removeEventListener('mouseleave', resume);
		};
	}, []);

	// Duplicate the card list for seamless infinite scroll
	const allCards = [...cards, ...cards];

	return (
		<section className="workouts-swipe section-padding">
			<div className="swipe-header text-center">
				<h2 className="section-title">
					The <span className="text-neon">Regimen</span>
				</h2>
				<p className="section-subtitle">
					Scroll or hover to explore every discipline
				</p>
			</div>

			<div className="carousel-track" ref={trackRef}>
				{allCards.map((card, i) => (
					<SpotlightCard key={i} card={card} trackRef={trackRef} />
				))}
			</div>
		</section>
	);
};

export default WorkoutsSwipe;

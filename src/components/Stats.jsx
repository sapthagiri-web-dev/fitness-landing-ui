import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import './Stats.css';

const stats = [
	{ end: 12000, suffix: '+', label: 'Active Members' },
	{ end: 97, suffix: '%', label: 'Satisfaction Rate' },
	{ end: 8, suffix: '+', label: 'Years of Excellence' },
	{ end: 340, suffix: '+', label: 'Transformations' }
];

const CountUp = ({ end, suffix }) => {
	const [count, setCount] = useState(0);
	const ref = useRef(null);
	const inView = useInView(ref, { once: true, margin: '-80px' });

	useEffect(() => {
		if (!inView) return;
		let start = 0;
		const duration = 2000;
		const step = end / (duration / 16);
		const timer = setInterval(() => {
			start += step;
			if (start >= end) {
				setCount(end);
				clearInterval(timer);
			} else setCount(Math.floor(start));
		}, 16);
		return () => clearInterval(timer);
	}, [inView, end]);

	return (
		<span ref={ref}>
			{count.toLocaleString()}
			{suffix}
		</span>
	);
};

const Stats = () => (
	<section className="stats-section">
		<div className="stats-inner">
			{stats.map((s, i) => (
				<motion.div
					key={i}
					className="stat-item"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: i * 0.12 }}
				>
					<h2 className="stat-value">
						<CountUp end={s.end} suffix={s.suffix} />
					</h2>
					<p className="stat-label">{s.label}</p>
				</motion.div>
			))}
		</div>
	</section>
);

export default Stats;

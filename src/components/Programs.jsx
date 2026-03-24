import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Heart, Flame, Zap, Shield, Target } from 'lucide-react';
import './Programs.css';

const programs = [
	{
		id: 0,
		title: 'Mass Builder',
		tag: 'HYPERTROPHY',
		desc:
			'Arnold-inspired splits designed for brutal mass gain. Overload the muscle, grow beyond limits.',
		icon: <Activity size={28} />,
		image: '/images/omid-armin-Wo7OTDRS2Io-unsplash.jpg',
		stats: [
			{ val: '5×', label: 'Days/Week' },
			{ val: '12+', label: 'Exercises' },
			{ val: '90m', label: 'Per Session' }
		],
		color: '#ffae00'
	},
	{
		id: 1,
		title: 'Iron Core',
		tag: 'STRENGTH',
		desc:
			'Functional power and unbreakable core stability. Science-backed programming for fast gainz.',
		icon: <Shield size={28} />,
		image: '/images/total-shape-wXBK9JrM0iU-unsplash.jpg',
		stats: [
			{ val: '4×', label: 'Days/Week' },
			{ val: '8', label: 'Exercises' },
			{ val: '60m', label: 'Per Session' }
		],
		color: '#ff6b35'
	},
	{
		id: 2,
		title: 'The Shred',
		tag: 'CONDITIONING',
		desc:
			'HIIT and metabolic circuits. Strip fat while retaining maximum muscle mass. Go savage.',
		icon: <Flame size={28} />,
		image: '/images/aaron-brogden-9y4MaTz2Js0-unsplash.jpg',
		stats: [
			{ val: '6×', label: 'Days/Week' },
			{ val: '15+', label: 'Exercises' },
			{ val: '45m', label: 'Per Session' }
		],
		color: '#e02020'
	},
	{
		id: 3,
		title: 'Power Surge',
		tag: 'EXPLOSIVE',
		desc:
			'Olympic lifts and plyometrics fused into one unstoppable program. Build raw explosive power.',
		icon: <Zap size={28} />,
		image: '/images/alora-griffiths-JNeYWQncbj8-unsplash.jpg',
		stats: [
			{ val: '4×', label: 'Days/Week' },
			{ val: '10', label: 'Exercises' },
			{ val: '75m', label: 'Per Session' }
		],
		color: '#8b5cf6'
	},
	{
		id: 4,
		title: 'Precision',
		tag: 'MOBILITY',
		desc:
			'Mobility drills and targeted muscle activation. The foundation every elite athlete builds on.',
		icon: <Target size={28} />,
		image: '/images/anastase-maragos-fG0p4Qh_aWI-unsplash.jpg',
		stats: [
			{ val: '3×', label: 'Days/Week' },
			{ val: '20+', label: 'Movements' },
			{ val: '50m', label: 'Per Session' }
		],
		color: '#10b981'
	}
];

const Programs = () => {
	const [active, setActive] = useState(0);

	return (
		<section id="programs" className="programs section-padding">
			<div className="container">
				<motion.div
					className="text-center programs-header"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.7 }}
				>
					<p className="programs-eyebrow">CHOOSE YOUR PATH</p>
					<h2 className="section-title">
						The <span className="text-neon">Doctrine</span>
					</h2>
					<p className="section-subtitle">
						Five elite training systems. One purpose — <em>total domination.</em>
					</p>
				</motion.div>

				<div className="accordion-grid">
					{programs.map((prog) => (
						<motion.div
							key={prog.id}
							className={`accordion-card ${active === prog.id ? 'is-active' : ''}`}
							onClick={() => setActive(prog.id)}
							layout
							transition={{ type: 'spring', stiffness: 220, damping: 30 }}
							style={{ '--accent': prog.color }}
						>
							{/* Background image always visible */}
							<div className="acc-bg">
								<img
									src={prog.image}
									alt={prog.title}
									loading="lazy"
									decoding="async"
								/>
								<div
									className="acc-overlay"
									style={{
										background: `linear-gradient(to top, rgba(5,5,5,0.96) 0%, rgba(5,5,5,0.5) 50%, rgba(5,5,5,0.2) 100%)`
									}}
								/>
							</div>

							{/* Collapsed: vertical rotated tag */}
							<div className="acc-tag">
								<span style={{ color: prog.color }}>{prog.tag}</span>
							</div>

							{/* Expanded content */}
							<div className="acc-content">
								<div
									className="acc-icon"
									style={{
										background: `rgba(${hexToRgb(prog.color)}, 0.12)`,
										borderColor: `rgba(${hexToRgb(prog.color)}, 0.3)`
									}}
								>
									<span style={{ color: prog.color }}>{prog.icon}</span>
								</div>

								<AnimatePresence>
									{active === prog.id && (
										<motion.div
											key="expanded"
											initial={{ opacity: 0, y: 20 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0, y: 10 }}
											transition={{ duration: 0.35, delay: 0.1 }}
											className="acc-expanded"
										>
											<h3 className="acc-title">{prog.title}</h3>
											<p className="acc-desc">{prog.desc}</p>

											<div className="acc-stats">
												{prog.stats.map((s, i) => (
													<div key={i} className="acc-stat">
														<span className="acc-stat-val" style={{ color: prog.color }}>
															{s.val}
														</span>
														<span className="acc-stat-label">{s.label}</span>
													</div>
												))}
											</div>

											<a
												href="#join"
												className="acc-btn"
												style={{ borderColor: prog.color, color: prog.color }}
											>
												START NOW →
											</a>
										</motion.div>
									)}
								</AnimatePresence>

								{/* Collapsed title sits at bottom */}
								{active !== prog.id && (
									<p className="acc-collapsed-title">{prog.title}</p>
								)}
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};

// Helper: convert 6-char hex to "r, g, b" for rgba()
function hexToRgb(hex) {
	const r = parseInt(hex.slice(1, 3), 16);
	const g = parseInt(hex.slice(3, 5), 16);
	const b = parseInt(hex.slice(5, 7), 16);
	return `${r}, ${g}, ${b}`;
}

export default Programs;

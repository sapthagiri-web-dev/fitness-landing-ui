import React, { useRef, useState } from 'react';
import './Transformation.css';

const Transformation = () => {
	const [pos, setPos] = useState(50);
	const containerRef = useRef(null);

	const onMove = (e) => {
		const rect = containerRef.current.getBoundingClientRect();
		const clientX = e.touches ? e.touches[0].clientX : e.clientX;
		const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
		setPos((x / rect.width) * 100);
	};

	return (
		<section className="transformation-section section-padding">
			<div className="container">
				<div className="text-center" style={{ marginBottom: '4rem' }}>
					<p className="programs-eyebrow">REAL RESULTS</p>
					<h2 className="section-title">
						The <span className="text-neon">Transformation</span>
					</h2>
					<p className="section-subtitle">
						Drag to reveal — 90 days on the Iron Doctrine.
					</p>
				</div>

				<div
					className="compare-wrapper"
					ref={containerRef}
					onMouseMove={onMove}
					onTouchMove={onMove}
				>
					{/* AFTER image (full width underneath) */}
					<img
						src="/images/anastase-maragos-fG0p4Qh_aWI-unsplash.jpg"
						alt="After"
						className="compare-img compare-after"
					/>

					{/* BEFORE image clipped on the left */}
					<div className="compare-before-clip" style={{ width: `${pos}%` }}>
						<img
							src="/images/alora-griffiths-JNeYWQncbj8-unsplash.jpg"
							alt="Before"
							className="compare-img"
						/>
					</div>

					{/* Vertical divider handle */}
					<div className="compare-handle" style={{ left: `${pos}%` }}>
						<div className="handle-line" />
						<div className="handle-circle">
							<span>◀</span>
							<span>▶</span>
						</div>
					</div>

					{/* Labels */}
					<span className="compare-label-before">BEFORE</span>
					<span className="compare-label-after">AFTER</span>
				</div>
			</div>
		</section>
	);
};

export default Transformation;

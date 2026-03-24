import React from 'react';
import './Testimonials.css';

const reviews = [
	{
		name: 'Arjun K.',
		role: 'Mass Builder · 6 months',
		stars: 5,
		text:
			"Packed on 8kg of lean mass. The trainers here don't mess around. Best decision of my life."
	},
	{
		name: 'Priya M.',
		role: 'Iron Core · 1 year',
		stars: 5,
		text:
			'I used to hate the gym. The energy here is completely different — raw, intense, and incredibly welcoming.'
	},
	{
		name: 'Siddharth R.',
		role: 'Elite Member · 3 years',
		stars: 5,
		text:
			'World-class equipment and an ironclad community. If you are serious about fitness in India, this is THE place.'
	},
	{
		name: 'Rohan T.',
		role: 'The Shred · 4 months',
		stars: 5,
		text:
			'Lost 14kg in 4 months without losing strength. The shred program is absolutely brutal and I love it.'
	},
	{
		name: 'Ananya S.',
		role: 'Precision · 8 months',
		stars: 5,
		text:
			'The mobility program fixed my 2-year back pain in weeks. I run faster and lift heavier than ever before.'
	},
	{
		name: 'Karthik V.',
		role: 'Power Surge · 6 months',
		stars: 5,
		text:
			'My vertical jump went from 24 to 32 inches. The explosive power programming is truly elite-level.'
	},
	{
		name: 'Deepa N.',
		role: 'Mass Builder · 10 months',
		stars: 5,
		text:
			'As a woman who wanted to build muscle, this was the first gym that took my goals seriously. Amazing coaches.'
	},
	{
		name: 'Vikranth P.',
		role: 'Iron Core · 2 years',
		stars: 5,
		text:
			'10x better than any gym I have been to in Bangalore. The programming is scientific and the results speak.'
	}
];

const StarRating = () => <div className="stars">{'★'.repeat(5)}</div>;

const TestimonialCard = ({ review }) => (
	<div className="marquee-card">
		<StarRating />
		<p className="t-text">"{review.text}"</p>
		<div className="t-author">
			<div className="t-avatar">{review.name[0]}</div>
			<div>
				<strong>{review.name}</strong>
				<span>{review.role}</span>
			</div>
		</div>
	</div>
);

const Testimonials = () => (
	<section id="testimonials" className="testimonials section-padding">
		<div className="text-center" style={{ marginBottom: '4rem' }}>
			<p className="programs-eyebrow">COMMUNITY</p>
			<h2 className="section-title">
				Success <span className="text-neon">Stories</span>
			</h2>
			<p className="section-subtitle">Real members. Real transformations.</p>
		</div>

		{/* Row 1 → scrolls left */}
		<div className="marquee-outer">
			<div className="marquee-track">
				{[...reviews, ...reviews].map((r, i) => (
					<TestimonialCard key={i} review={r} />
				))}
			</div>
		</div>

		{/* Row 2 → scrolls right */}
		<div className="marquee-outer" style={{ marginTop: '1.5rem' }}>
			<div className="marquee-track reverse">
				{[
					...reviews.slice(4),
					...reviews.slice(0, 4),
					...reviews.slice(4),
					...reviews.slice(0, 4)
				].map((r, i) => (
					<TestimonialCard key={i} review={r} />
				))}
			</div>
		</div>
	</section>
);

export default Testimonials;

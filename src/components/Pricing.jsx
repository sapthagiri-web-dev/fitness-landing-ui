import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Crown } from 'lucide-react';
import './Pricing.css';

const plans = [
	{
		name: 'Starter',
		price: '1,499',
		period: 'mo',
		icon: <Zap size={24} />,
		color: '#10b981',
		features: [
			'Full gym access',
			'Locker room',
			'2 Group classes/month',
			'Fitness assessment',
			'Mobile app access'
		],
		cta: 'Get Started',
		popular: false
	},
	{
		name: 'Iron',
		price: '2,999',
		period: 'mo',
		icon: <Crown size={24} />,
		color: '#ffae00',
		features: [
			'Everything in Starter',
			'Unlimited group classes',
			'2 PT sessions/month',
			'Nutrition consult',
			'Priority booking',
			'Guest passes (2/mo)'
		],
		cta: 'Join The Iron',
		popular: true
	},
	{
		name: 'Elite',
		price: '5,499',
		period: 'mo',
		icon: <Crown size={24} />,
		color: '#8b5cf6',
		features: [
			'Everything in Iron',
			'8 PT sessions/month',
			'Custom meal plan',
			'Body composition scans',
			'24/7 access',
			'VIP lounge + recovery'
		],
		cta: 'Go Elite',
		popular: false
	}
];

const Pricing = () => (
	<section id="join" className="pricing section-padding">
		<div className="container">
			<motion.div
				className="text-center"
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.7 }}
			>
				<p className="programs-eyebrow">MEMBERSHIP</p>
				<h2 className="section-title">
					Choose Your <span className="text-neon">Plan</span>
				</h2>
				<p className="section-subtitle">No contracts. No excuses. Just results.</p>
			</motion.div>

			<div className="pricing-grid">
				{plans.map((plan, i) => (
					<motion.div
						key={i}
						className={`pricing-card ${plan.popular ? 'popular' : ''}`}
						style={{ '--card-accent': plan.color }}
						initial={{ opacity: 0, y: 40 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: i * 0.15 }}
						whileHover={{ y: -8 }}
					>
						{plan.popular && <div className="popular-badge">MOST POPULAR</div>}

						<div
							className="plan-icon"
							style={{
								background: `rgba(${hexToRgb(plan.color)},0.12)`,
								color: plan.color,
								borderColor: `rgba(${hexToRgb(plan.color)},0.3)`
							}}
						>
							{plan.icon}
						</div>

						<h3 className="plan-name">{plan.name}</h3>

						<div className="plan-price">
							<span className="currency">₹</span>
							<span className="amount">{plan.price}</span>
							<span className="period">/{plan.period}</span>
						</div>

						<ul className="plan-features">
							{plan.features.map((f, j) => (
								<li key={j}>
									<Check size={14} style={{ color: plan.color, flexShrink: 0 }} />
									{f}
								</li>
							))}
						</ul>

						<a
							href="#"
							className="plan-cta"
							style={{
								borderColor: plan.color,
								color: plan.popular ? '#000' : plan.color,
								background: plan.popular ? plan.color : 'transparent'
							}}
						>
							{plan.cta}
						</a>
					</motion.div>
				))}
			</div>
		</div>
	</section>
);

function hexToRgb(hex) {
	const r = parseInt(hex.slice(1, 3), 16);
	const g = parseInt(hex.slice(3, 5), 16);
	const b = parseInt(hex.slice(5, 7), 16);
	return `${r},${g},${b}`;
}

export default Pricing;

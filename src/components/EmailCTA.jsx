import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import './EmailCTA.css';

const EmailCTA = () => {
	const [email, setEmail] = useState('');
	const [submitted, setSubmitted] = useState(false);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (email) setSubmitted(true);
	};

	return (
		<section className="email-cta">
			{/* Animated background orbs */}
			<div className="cta-orb cta-orb-1" />
			<div className="cta-orb cta-orb-2" />

			<div className="container cta-inner">
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.7 }}
					className="cta-content"
				>
					<p className="cta-eyebrow">
						<Sparkles size={14} /> LIMITED SPOTS AVAILABLE
					</p>
					<h2 className="cta-headline">
						Ready to <span className="text-neon">Dominate</span>?
					</h2>
					<p className="cta-sub">
						Drop your email. We will send you a free 7-day trial pass + custom starter
						program — no credit card needed.
					</p>

					{!submitted ? (
						<form className="cta-form" onSubmit={handleSubmit}>
							<div className="cta-input-wrap">
								<input
									type="email"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									placeholder="your@email.com"
									required
									className="cta-input"
								/>
								<button type="submit" className="cta-submit">
									<Send size={16} />
									Claim Free Pass
								</button>
							</div>
							<p className="cta-note">No spam. Unsubscribe anytime. 🔒</p>
						</form>
					) : (
						<motion.div
							initial={{ scale: 0.8, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							className="cta-success"
						>
							<span className="success-icon">✅</span>
							<p>You're in! Check your inbox for your free pass.</p>
						</motion.div>
					)}
				</motion.div>
			</div>
		</section>
	);
};

export default EmailCTA;

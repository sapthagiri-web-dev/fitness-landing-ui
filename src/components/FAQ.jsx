import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import './FAQ.css';

const faqs = [
	{
		q: 'Is there a free trial available?',
		a: 'Yes! We offer a complimentary 7-day trial pass to all new members. Just fill out the form above and we will send your pass directly to your inbox — no credit card required.'
	},
	{
		q: 'What are your operating hours?',
		a: 'We are open Monday to Saturday from 5:00 AM to 11:00 PM, and Sundays from 6:00 AM to 9:00 PM. Elite members enjoy 24/7 access via their membership keycard.'
	},
	{
		q: 'Is it suitable for beginners?',
		a: 'Absolutely. Every new member gets a complimentary fitness assessment and a one-on-one onboarding session with a certified trainer, so you always know exactly where to start.'
	},
	{
		q: 'Can I switch my membership plan?',
		a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle. Just speak to our front desk team or message us on WhatsApp.'
	},
	{
		q: 'Do you offer personal training?',
		a: 'Yes. Our Iron and Elite plans include dedicated PT sessions. You can also purchase standalone PT packages. All our trainers are ACSM or NSCA certified.'
	},
	{
		q: 'What equipment do you have?',
		a: 'We have a full free-weights area, Olympic platforms, cable machines, cardio equipment, a dedicated functional training zone, and a recovery area with foam rollers and stretching mats.'
	},
	{
		q: 'Is there parking available?',
		a: 'Yes, we have free dedicated parking for up to 60 vehicles right outside the facility. Bike racks are also available.'
	}
];

const FAQ = () => {
	const [open, setOpen] = useState(null);

	return (
		<section className="faq section-padding">
			<div className="container">
				<motion.div
					className="text-center"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					style={{ marginBottom: '4rem' }}
				>
					<p className="programs-eyebrow">GOT QUESTIONS?</p>
					<h2 className="section-title">
						Frequently <span className="text-neon">Asked</span>
					</h2>
				</motion.div>

				<div className="faq-list">
					{faqs.map((faq, i) => (
						<motion.div
							key={i}
							className={`faq-item ${open === i ? 'open' : ''}`}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.4, delay: i * 0.06 }}
						>
							<button
								className="faq-question"
								onClick={() => setOpen(open === i ? null : i)}
							>
								<span>{faq.q}</span>
								<span className="faq-icon">
									{open === i ? <Minus size={18} /> : <Plus size={18} />}
								</span>
							</button>

							<AnimatePresence initial={false}>
								{open === i && (
									<motion.div
										key="answer"
										initial={{ height: 0, opacity: 0 }}
										animate={{ height: 'auto', opacity: 1 }}
										exit={{ height: 0, opacity: 0 }}
										transition={{ duration: 0.35, ease: 'easeInOut' }}
										className="faq-answer-wrap"
									>
										<p className="faq-answer">{faq.a}</p>
									</motion.div>
								)}
							</AnimatePresence>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};

export default FAQ;

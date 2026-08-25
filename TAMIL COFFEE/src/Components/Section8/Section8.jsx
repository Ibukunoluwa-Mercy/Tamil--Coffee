import React from 'react'
import './Section8.css'
import { useState } from 'react'

const Section8 = () => {
	const [openIndex, setOpenIndex] = useState(null)
	const toggleAccordion = (index) => {
		if (openIndex === index) {
			setOpenIndex(null);
		} else {
			setOpenIndex(index);
		}
	};
	const faqs = [
		{
			question: "How do you source your coffee beans?",
			answer: "We source our beans through 100% direct trade relationships with estates in the Nilgiri Hills, Valparai, and Shevaroys in Tamil Nadu. We visit the farms personally, verify their environmental practices, and pay premium rates directly to the farmers, ensuring absolute transparency and quality."
		},
		{
			question: "What makes South Indian Filter Coffee unique?",
			answer: "Traditional South Indian Filter Coffee blends dark roasted coffee beans with high-quality chicory (usually around 15% to 30%). The chicory gives the brew a rich, heavy body, a unique earthy aroma, and a bittersweet profile that pairs beautifully with frothed hot milk and sugar."
		},
		{
			question: "How does the coffee subscription work?",
			answer: "With our subscription, you choose your favorite blends or single origins, set the delivery frequency (weekly, bi-weekly, or monthly), and choose whether you want whole beans or custom grind sizes. You save 15% on your first 5 shipments and can pause or cancel anytime through your account dashboard."
		},
		{
			question: "What is your roasting schedule?",
			answer: "To guarantee maximum freshness, we roast in small micro-batches twice a week (Tuesdays and Thursdays). Subscriptions and orders placed online are roasted to order and shipped within 24-48 hours of roasting, arriving at your doorstep peak-fresh."
		},
		{
			question: "Do you offer custom grinding options?",
			answer: "Yes! We offer a range of grinding styles: Whole Bean, South Indian Filter (Medium-Fine Chicory Blend), French Press (Coarse), Drip (Medium), and Espresso (Very Fine). You can select your preferred grind on any product page before adding it to your cart."
		}
	];


	return (
		<>
			<section className='section8'>
				<div className='sub-section8'>
					<div className='first-section8'>
						<h4 className='faq-tag'>FAQ</h4>
						<h2 className="faq-main-title">Frequently Asked Questions</h2>
						<p className='faq-description'>Have questions about our single-origin coffees, brewing methods, or subscriptions? Find quick answers here, or reach out to our support team.
						</p>
						<button className='faq-support-btn'>CONTACT SUPPORT</button>
					</div>

					<div className="faq-wrapper">
						{faqs.map((faq, index) => (
							<div
								key={index}
								className="faq-item"
								onClick={() => toggleAccordion(index)}
							>
								<div className="faq-question-row">
									<h3 className={`faq-question ${openIndex === index ? 'active' : ''}`}>
										{faq.question}
									</h3>
									<span className={`faq-icon ${openIndex === index ? 'active' : ''}`}>
										+
									</span>
								</div>
								<div className={`faq-answer-wrapper ${openIndex === index ? 'open' : ''}`}>
									<div className="faq-answer-inner">
										<p className="faq-answer">
											{faq.answer}
										</p>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>
		</>
	)
}
export default Section8
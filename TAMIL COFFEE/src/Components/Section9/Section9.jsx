import React, { useState } from 'react';
import { toast } from 'react-toastify';
import './Section9.css';

const Section9 = () => {
	const [email, setEmail] = useState('');

	const handleSubmit = (e) => {
		e.preventDefault();
		if (email) {
			toast.success("Thank you for subscribing! Watch your inbox for a 15% welcome coupon.", {
				position: "bottom-right",
				autoClose: 4000,
				hideProgressBar: true,
				closeOnClick: true,
				pauseOnHover: true,
				draggable: true,
				icon: false,
				style: {
					backgroundColor: '#1c1815',
					color: '#ffffff',
					border: '1px solid #c5a059',
					whiteSpace: 'nowrap',
					width: '100%'
				},
			});
			setEmail('');    
			e.target.reset();
		}
	};

	return (
		<section className="section-9-container">
			<div className="newsletter-card">
				<span className="newsletter-tag">THE ROASTERS CLUB</span>
				<h2 className="newsletter-title">Join Our Inner Circle</h2>
				<p className="newsletter-desc">
					Subscribe to receive early access to micro-lot harvests, exclusive discounts, invitations to roasting room cuppings, and free home-brewing guides.
				</p>

				<form className="newsletter-form" onSubmit={handleSubmit}>
					<input
						type="email"
						placeholder="Enter your email address"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
						className="newsletter-input"
					/>
					<button type="submit" className="newsletter-btn">
						SUBSCRIBE NOW
					</button>
				</form>
			</div>
		</section>
	);
};

export default Section9;
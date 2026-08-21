import React from 'react'
import './Section7.css'

const Section7 = () => {
	return (
		<>
			<section className='section7'>
				<div className='section7-container'>
					<div className='section7-title'>
						<h4>TESTIMONIALS</h4>
						<h2>What Our Coffee Connoisseurs Say</h2>
					</div>

					<div className='section7-flex'>
						<div className='section7-flex-one'>
							<div className='section7-icon'>
								<div><i class="fa-solid fa-star"></i></div>
								<div><i class="fa-solid fa-star"></i></div>
								<div><i class="fa-solid fa-star"></i></div>
								<div><i class="fa-solid fa-star"></i></div>
								<div><i class="fa-solid fa-star"></i></div>
							</div>
							<p className='section7-p'>"The South Indian Filter Blend brought back childhood memories of Chennai
								mornings. The aroma is heavenly and the Chicory ratio is absolutely perfect
								Truly an authentic experience!"</p>
							<div className='sub-section7-grid-one'>
								<div className='div-am'>
									AM
								</div>
								<div className='sub-section7-grid-two'>
									<h4>Anand Mahadevan</h4>
									<p>Verified Buyer • Bengaluru</p>
								</div>
							</div>
						</div>

						<div className='section7-flex-one'>
							<div className='section7-icon'>
								<i class="fa-solid fa-star"></i>
								<i class="fa-solid fa-star"></i>
								<i class="fa-solid fa-star"></i>
								<i class="fa-solid fa-star"></i>
								<i class="fa-solid fa-star"></i>
							</div>
							<p className='section7-p'>"I'm a self-proclaimed coffee snob, and the Single Origin Nilgiri Hills is one of the brightest, cleanest coffees I've tasted this year. Complex cardamom notes and super smooth finish."</p>
							<div className='sub-section7-grid-one'>
								<div className='div-am'>
									PZ
								</div>
								<div className='sub-section7-grid-two'>
									<h4>Priya Zachariah</h4>
									<p>Coffee Roaster • Coimbatore</p>
								</div>
							</div>
						</div>

						<div className='section7-flex-one'>
							<div className='section7-icon'>
								<i class="fa-solid fa-star"></i>
								<i class="fa-solid fa-star"></i>
								<i class="fa-solid fa-star"></i>
								<i class="fa-solid fa-star"></i>
								<i class="fa-solid fa-star"></i>
							</div>
							<p className='section7-p'>"The Nitro Cardamom Cold Brew is pure magic. It's thick, creamy, has a velvet head, and the sweet herbal spice of cardamom is perfectly balanced. I buy it by the pack every week!"</p>
							<div className='sub-section7-grid-one'>
								<div className='div-am'>
									RK
								</div>
								<div className='sub-section7-grid-two'>
									<h4>Rohan Krishnan</h4>
									<p>Verified Buyer • Chennai</p>
								</div>
							</div>
						</div>

					</div>
				</div>
			</section>
		</>
	)
}
export default Section7
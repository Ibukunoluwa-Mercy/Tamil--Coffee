import React from 'react'
import './header.css'

const Header = () => {
	return (
		<>
				<div className='header-general'>
					<div className='header-one'>
						<div><span>FREE SHIPPING ON ORDERS OVER $40</span></div>
						<div><span>.</span></div>
						<div><span>SAVE 15% ON YOUR FIRST 5 SUBSCRIPTION SHIPMENTS WITH CODE Tamil1500</span></div>
						<div><span>.</span></div>
						<div><span>FREE SHIPPING ON ORDERS OVER $40</span></div>
						<div><span>.</span></div>
						<div><span>SAVE 15% ON YOUR FIRST 5 SUBSCRIPTION SHIPMENTS WITH CODE Tamil1500</span></div>
					</div>

					<div className='header-two'>
						<div className='sub-header-two'><a href="#">
							<div><i class="fa-solid fa-magnifying-glass"></i></div>
							<div>Search</div>
						</a></div>

						<div className='sub-header-two'>
							<a href="#">
								<div><i class="fa-regular fa-user"></i></div>
								<div>Account</div>
							</a>
						</div>

						<div className='sub-header-two'><a href="#">
							<div><i class="fa-solid fa-bag-shopping"></i></div>
							<div>Cart(0)</div>
						</a></div>

					</div>

				</div>

		</>
	)
}
export default Header
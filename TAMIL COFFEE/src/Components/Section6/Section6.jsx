import React from 'react'
import './Section6.css'
import { useState } from 'react'
import { useCart } from '../../Context/CartContext';
import Tea1 from '../../assets/iced-filter.jpg'
import Tea2 from '../../assets/cold-brew.jpg'
import Tea3 from '../../assets/shakerato.jpg'
import Tea4 from '../../assets/coconut-cream.jpg'
import Tea5 from '../../assets/spiced-iced.jpg'
import Tea6 from '../../assets/vanilla-bean.jpg'
import Tea7 from '../../assets/mocha-frappe.jpg'
import Tea8 from '../../assets/affogato-caffe.jpg'
import Tea9 from '../../assets/rose-latte.jpg'
import Tea10 from '../../assets/signature.jpg'

const goods = [
	{
		id: 1,
		category: "TRADITIONAL",
		title: "Classic Iced Filter Coffee",
		notes: "Chicory Blend • Creamy • Sweet",
		price: 6.50,
		image: Tea1
	},
	{
		id: 2,
		category: "NITRO COLD BREW",
		title: "Nitro Cardamom Cold Brew",
		notes: "Infused Spices • Creamy Head • Smooth",
		price: 7.50,
		image: Tea2
	},
	{
		id: 3,
		category: "SHAKEN",
		title: "Shakerato Gold",
		notes: "Double Espresso • Citrus Zest • Frothy",
		price: 6.00,
		image: Tea3
	},
	{
		id: 4,
		category: "SPECIALTY",
		title: "Coconut Cream Iced Latte",
		notes: "Espresso • Coconut Milk • Nutty",
		price: 7.00,
		image: Tea4
	},
	{
		id: 5,
		category: "CLASSIC",
		title: "Spiced Iced Americano",
		notes: "Espresso • Cinnamon Dust • Clean",
		price: 5.50,
		image: Tea5
	},
	{
		id: 6,
		category: "COLD BREW",
		title: "Vanilla Bean Cold Foam Brew",
		notes: "Sweet Cream Foam • Smooth • Rich",
		price: 8.00,
		image: Tea6
	},
	{
		id: 7,
		category: "BLENDED",
		title: "Mocha Frappé Supreme",
		notes: "Blended Espresso • Dark Cocoa • Cream",
		price: 7.50,
		image: Tea7
	},
	{
		id: 8,
		category: "DESSERT COFFEE",
		title: "Affogato Al Caffè",
		notes: "Espresso • Vanilla Gelato • Rich",
		price: 8.50,
		image: Tea8
	},
	{
		id: 9,
		category: "SFLORAL SIPS",
		title: "Iced Rose Latte",
		notes: "Rose Infusion • Sweet Milk • Espresso",
		price: 7.00,
		image: Tea9
	},
	{
		id: 10,
		category: "COLD BREW",
		title: "Signature Sea Salt Cold Brew",
		notes: "Salty Sweet Cream • Dark Roast Brew",
		price: 7.50,
		image: Tea10
	}
]

function ProductCard({ category, title, notes, price, image }) {
	const [isAdded, setIsAdded] = useState(false);

	const { addToCart } = useCart();

	const handleAddToCart = () => {
		setIsAdded(true);
		addToCart(title);
		setTimeout(() => {
			setIsAdded(false);
		}, 1500);

	};

	return (
		<div className="good-card">
			{image ? (
				<div className="good-image-container">
					<img src={image} alt={title} />
				</div>
			) : (
				<div className="image-placeholder"></div>
			)}

			<div className="card-content">
				<span className="good-category">{category}</span>
				<h3 className="good-title">{title}</h3>
				<p className="good-notes">{notes}</p>

				<div className="card-footer">
					<span className="good-price">${price.toFixed(2)}</span>
					<button
						className={`add-button `}
						onClick={handleAddToCart}
					>
						{'+'}
					</button>
				</div>
			</div>
		</div>
	);
}

const Section6 = () => {
	return (
		<>
			<section className='section6'>
				<div className='container-goods'>
					<div className='sub-section6'>
						<span>THE ICE MENU</span>
						<h2>Chill Out With Our Premium Ice Coffee Range</h2>
					</div>

					<div className="good-grid">
						{goods.map((good) => (
							<ProductCard
								key={good.id}
								category={good.category}
								title={good.title}
								notes={good.notes}
								price={good.price}
								image={good.image}
							/>
						))}
					</div>
				</div>
			</section>




		</>
	)
}
export default Section6
import React from 'react'
import './Section5.css'
import { useState } from 'react'
import Coffee1 from '../../assets/colombia.png'
import Coffee2 from '../../assets/supremo.png'
import Coffee3 from '../../assets/houseblend.png'
import Coffee4 from '../../assets/swiss.png'
import Coffee5 from '../../assets/nilgiri.jpg'
import Coffee6 from '../../assets/south-indian.jpg'
import Coffee7 from '../../assets/classic-coffeemix.png'
import Coffee8 from '../../assets/valparai.jpg'
import Coffee9 from '../../assets/mysore.jpg'
import Coffee10 from '../../assets/malabar.jpg'
import Coffee11 from '../../assets/araku.jpg'
import Coffee12 from '../../assets/shevaroys.jpg'
import Coffee13 from '../../assets/anamalai.jpg'
import Coffee14 from '../../assets/cardamon.png'
import Coffee15 from '../../assets/coorg.jpg'
import Leaf from '../../assets/leaf.svg'
import { useCart } from '../../Context/CartContext';


const products = [
  {
    id: 1,
    category: "SINGLE ORIGIN",
    title: "Ethiopia Yirgacheffe",
    notes: "Floral • Citrus • Bright",
    price: 18.00,
    image: Coffee1
  },
  {
    id: 2,
    category: "SINGLE ORIGIN",
    title: "Colombia Supremo",
    notes: "Caramel • Nutty • Smooth",
    price: 17.00,
    image: Coffee2
  },
  {
    id: 3,
    category: "BLEND",
    title: "House Blend",
    notes: "Chocolate • Balanced • Rich",
    price: 16.00,
    image: Coffee3
  },
  {
    id: 4,
    category: "DECAF",
    title: "Swiss Water Decaf",
    notes: "Mellow • Clean • Smooth",
    price: 17.00,
    image: Coffee4
  },
  {
    id: 5,
    category: "SINGLE ORIGIN",
    title: "Nilgiri Hills Premium",
    notes: "Cardamom • Floral • Smooth",
    price: 19.00,
    image: Coffee5
  },
  {
    id: 6,
    category: "SIGNATURE BLEND",
    title: "South Indian Filter Blend",
    notes: "Chicory • Strong • Velvety",
    price: 16.50,
    image: Coffee6
  },
  {
    id: 7,
    category: "INSTANT MIX",
    title: "Classic Coffee Mix",
    notes: "Creamy • Sweet • Roasted",
    price: 14.00,
    image: Coffee7
  },
  {
    id: 8,
    category: "SINGLE ORIGIN",
    title: "Valparai Estate Dark",
    notes: "Dark Chocolate • Bold • Full-bodied",
    price: 20.00,
    image: Coffee8
  },
  {
    id: 9,
    category: "SINGLE ORIGIN",
    title: "Mysore Nuggets Extra Bold",
    notes: "Caramel • Citrus • Spiced",
    price: 21.00,
    image: Coffee9
  },
  {
    id: 10,
    category: "SINGLE ORIGIN",
    title: "Malabar Monsoon AA",
    notes: "Earthy • Spicy • Low Acid",
    price: 18.50,
    image: Coffee10
  },
  {
    id: 11,
    category: "ORGANIC",
    title: "Araku Valley Organic",
    notes: "Chocolate • Honey • Rich",
    price: 22.00,
    image: Coffee11
  },
  {
    id: 12,
    category: "SIGNATURE BLEND",
    title: "Shevaroys Golden Roast",
    notes: "Nutty • Sweet • Smooth",
    price: 17.50,
    image: Coffee12
  },
  {
    id: 13,
    category: "ESPRESSO",
    title: "Anamalai Espresso Blend",
    notes: "Dark Cocoa • Creamy • Bold",
    price: 19.50,
    image: Coffee13
  },
  {
    id: 14,
    category: "FLAVORED",
    title: "Cardamom Infused Coffee",
    notes: "Spiced • Sweet • Aromatic",
    price: 16.00,
    image: Coffee14
  },
  {
    id: 15,
    category: "PEABERRY",
    title: "Coorg Peaberry Special",
    notes: "Fruity • Balanced • Bright",
    price: 20.50,
    image: Coffee14
  },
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
    <div className="product-card">
      {image ? (
        <div className="image-container">
          <img src={image} alt={title} />
        </div>
      ) : (
        <div className="image-placeholder"></div>
      )}

      <div className="card-content">
        <span className="product-category">{category}</span>
        <h3 className="product-title">{title}</h3>
        <p className="product-notes">{notes}</p>

        <div className="card-footer">
          <span className="product-price">${price.toFixed(2)}</span>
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

const Section5 = () => {
  return (
    <>
      <section className='section5'>
        <div className="app-container">
          <div className='collection-grid'>
            <div className='collection'>
              <span>OUR COLLECTION</span>
              <h2>Exceptional Coffees, Extraordinary Moments</h2>
              <p>Explore our handpicked selection of premium coffees, crafted for true connoisseurs.</p>
              <a href="#">VIEW ALL COFFEES</a>
            </div>
            <div className='collection-image'><img src={Leaf} alt="Leaf" /></div>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                category={product.category}
                title={product.title}
                notes={product.notes}
                price={product.price}
                image={product.image}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
export default Section5
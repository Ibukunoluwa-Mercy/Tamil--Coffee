import React from 'react'
import './Section5.css'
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


const products = [
  {
    id: 1,
    category: "SINGLE ORIGIN",
    title: "Ethiopia Yirgacheffe",
    notes: "Floral • Citrus • Bright",
    price: "$18.00",
    image: Coffee1
  },
  {
    id: 2,
    title1: "SINGLE ORIGIN",
    title2: "Colombia Supremo",
    notes: "Caramel • Nutty • Smooth",
    price: "$17.00",
    image: Coffee2
  },
  {
    id: 3,
    title1: "BLEND",
    title2: "House Blend",
    notes: "Chocolate • Balanced • Rich",
    price: "$16.00",
    image: Coffee3
  },
  {
    id: 4,
    title1: "DECAF",
    title2: "Swiss Water Decaf",
    notes: "Mellow • Clean • Smooth",
    price: "$17.00",
    image: Coffee4
  },
  {
    id: 5,
    title1: "SINGLE ORIGIN",
    title2: "Nilgiri Hills Premium",
    notes: "Cardamom • Floral • Smooth",
    price: "$19.00",
    image: Coffee5
  },
  {
    id: 6,
    title1: "SIGNATURE BLEND",
    title2: "South Indian Filter Blend",
    notes: "Chicory • Strong • Velvety",
    price: "$16.50",
    image: Coffee6
  },
  {
    id: 7,
    title1: "INSTANT MIX",
    title2: "Classic Coffee Mix",
    notes: "Creamy • Sweet • Roasted",
    price: "$14.00",
    image: Coffee7
  },
  {
    id: 8,
    title1: "SINGLE ORIGIN",
    title2: "Valparai Estate Dark",
    notes: "Dark Chocolate • Bold • Full-bodied",
    price: "$20.00",
        image: Coffee8
  },
  {
    id: 9,
    title1: "SINGLE ORIGIN",
    title2: "Mysore Nuggets Extra Bold",
    notes: "Caramel • Citrus • Spiced",
    price: "$21.00",
        image: Coffee9
  },
  {
    id: 10,
    title1: "SINGLE ORIGIN",
    title2: "Malabar Monsoon AA",
    notes: "Earthy • Spicy • Low Acid",
    price: "$18.50",
        image: Coffee10
  },
  {
    id: 11,
    title1: "ORGANIC",
    title2: "Araku Valley Organic",
    notes: "Chocolate • Honey • Rich",
    price: "$22.00",
        image: Coffee11
  },
  {
    id: 12,
    title1: "SIGNATURE BLEND",
    title2: "Shevaroys Golden Roast",
    notes: "Nutty • Sweet • Smooth",
    price: "$17.50",
        image: Coffee12
  },
  {
    id: 13,
    title1: "ESPRESSO",
    title2: "Anamalai Espresso Blend",
    notes: "Dark Cocoa • Creamy • Bold",
    price: "$19.50",
        image: Coffee13
  },
  {
    id: 14,
    title1: "FLAVORED",
    title2: "Cardamom Infused Coffee",
    notes: "Spiced • Sweet • Aromatic",
    price: "$16.00",
        image: Coffee14
  },
  {
    id: 15,
    title1: "PEABERRY",
    title2: "Coorg Peaberry Special",
    notes: "Fruity • Balanced • Bright",
    price: "$20.50",
        image: Coffee14
  },
]

const Section5 = () => {
  return (
    <>
      <section className='section5'>
        <div className='sub-section5'>
          <div className='collection'>
            <span>OUR COLLECTION</span>
            <h2>Exceptional Coffees, Extraordinary Moments</h2>
            <p>Explore our handpicked selection of premium coffees, crafted for true connoisseurs.</p>
            <a href="#">VIEW ALL COFFEES</a>
          </div>

          <div className='card-section5'>

          </div>





        </div>
      </section>
    </>
  )
}
export default Section5
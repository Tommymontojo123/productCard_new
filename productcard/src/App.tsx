import Products from './components/products'
import './App.css'

function App() {
  return (
    <>
      <div className="product">
      <Products
      img = './public/shoe1.jpg'
      proname = 'Sneaker Off-White'
      proyear = '2024'
      price= '$38.00'
      brand= 'NIKE'
      plusicon= './public/plus.jpg'
      />
       <Products
      img = './public/shoe2.jpg'
      proname = 'Sneaker Off-White'
      proyear = '2024'
      price= '$38.00'
      brand= 'NIKE'
      plusicon= './public/plus.jpg'
      />
       <Products
      img = './public/shoe3.jpg'
      proname = 'Sneaker Off-White'
      proyear = '2024'
      price= '$38.00'
      brand= 'NIKE'
      plusicon= './public/plus.jpg'
      />

      </div>
      
    </>
  )
}

export default App

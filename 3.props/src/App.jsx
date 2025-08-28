import { useState } from 'react'
import './App.css'
import Product from './Product'
import Container from './Container'

function App() {
  const productName = "fridge"
  const price = 15000
  return (

    <div>
      <Container >
        <Product productName={productName} price={price} />
      </Container>
    </div>

  )
}

export default App

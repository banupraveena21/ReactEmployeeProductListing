import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProductCard from './ProductCard';
import './index.css'

const ProductList = () => {
  const products = [
    {
      title: 'Apple iPhone 13',
      price: 999,
      isAvailable: true,
      discount: 10,
      image: 'https://via.placeholder.com/300x200.png?text=Iphone+13',
    },
    {
      title: 'Samsung Galaxy S21',
      price: 799,
      isAvailable: false,
      image: 'https://via.placeholder.com/300x200.png?text=Galaxy+S21',
    },
    {
      title: 'OnePlus 9 Pro',
      price: 1069,
      isAvailable: true,
      image: 'https://via.placeholder.com/300x200.png?text=OnePlus+9+Pro',
    },
    {
      title: 'Sony WH-1000XM4 Headphones',
      price: 348,
      isAvailable: true,
      discount: 15,
      image: 'https://via.placeholder.com/300x200.png?text=Sony+Headphones',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {products.map((product, index) => (
        <ProductCard
          key={index}
          title={product.title}
          price={product.price}
          isAvailable={product.isAvailable}
          discount={product.discount}
          image={product.image}
        />
      ))}
    </div>
  );
};

export default ProductList;
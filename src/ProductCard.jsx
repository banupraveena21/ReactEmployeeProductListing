import React from 'react';

// Default Props for optional discount
const ProductCard = ({ title, price, isAvailable, discount, image }) => {
  return (
    <div className="max-w-xs bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-200">
      <img src={image} alt={title} className="w-full h-48 object-cover mb-4 rounded-md" />
      <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
      <p className="text-gray-600">Price: ${price}</p>

      {/* Conditional Rendering for Availability */}
      <p className={`font-bold ${isAvailable ? 'text-green-500' : 'text-red-500'}`}>
        {isAvailable ? 'In Stock' : 'Out of Stock'}
      </p>

      {/* Conditional Rendering for Discount */}
      {discount && (
        <p className="text-red-500 font-semibold">
          Discount: {discount}% OFF
        </p>
      )}
    </div>
  );
};

// Default Props for discount (if not provided)
ProductCard.defaultProps = {
  discount: 0,
};

export default ProductCard;

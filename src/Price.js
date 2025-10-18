// src/Price.js
import React from 'react';
import product from './product';

const Price = () => {
  return <p className="card-text fs-4 fw-bold text-success">${product.price}</p>;
};

export default Price;
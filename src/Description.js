// src/Description.js
import React from 'react';
import product from './product';

const Description = () => {
  return <p className="card-text text-muted fst-italic">{product.description}</p>;
};

export default Description;
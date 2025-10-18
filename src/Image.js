// src/Image.js
import React from 'react';
import product from './product';
import { Card } from 'react-bootstrap';

const Image = () => {
  return (
    <Card.Img 
      variant="top" 
      src={product.imageURL} 
      alt={product.name} 
      style={{ borderBottom: '1px solid #dee2e6' }}
    />
  );
};

export default Image;
// src/App.js
import React from 'react';
import { Card, Container, Button } from 'react-bootstrap';
// Import the four display components
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

// Variable to store the first name (for conditional display)
const firstName = "Sam"; // <-- CHANGE THIS NAME or set to null/empty string to see the fallback message!

const App = () => {
  // Conditional variables for the message and image display
  const greetingMessage = firstName 
    ? `Hello, ${firstName}!` 
    : "Hello, there!";
    
  return (
    <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100 p-3" style={{ backgroundColor: '#f0f4f8' }}>
      
      {/* Product Card using React-Bootstrap */}
      <Card style={{ width: '25rem', boxShadow: '0 10px 20px rgba(0,0,0,0.15)', borderRadius: '15px' }}>
        
        {/* 1. Image Component */}
        <Image />
        
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-2">
            {/* 2. Name Component */}
            <Name />
            {/* 3. Price Component */}
            <Price />
          </div>
          
          {/* 4. Description Component */}
          <Description />
          
          <Button variant="dark" className="mt-3 w-100">Add to Cart</Button>
        </Card.Body>
      </Card>

      {/* Conditional Greeting Message */}
      <div className="mt-4 p-3 border rounded shadow-sm text-center" style={{ backgroundColor: '#fff', width: '25rem' }}>
        <h2>{greetingMessage}</h2>
        
        {/* Conditional Image Display */}
        {firstName && (
          <div className="mt-3">
            <p className="mb-2 text-info">Since you provided your name, here's a random image:</p>
            <img 
              src="https://picsum.photos/100/100" 
              alt="Random confirmation" 
              className="rounded-circle border border-primary p-1"
            />
          </div>
        )}
      </div>

    </Container>
  );
};

export default App;
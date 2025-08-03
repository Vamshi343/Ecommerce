import React from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import { useCart } from '../Context/CartContext';
import './ProductCard.css';

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const discountedPrice = (
    product.price - (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i}>⭐</span>);
    }
    return stars;
  };

  return (
    <Card className="product-card shadow-sm">
      <div className="position-relative">
        <Card.Img
          variant="top"
          src={product.thumbnail}
          style={{ height: '200px', objectFit: 'cover' }}
        />
        {product.discountPercentage > 0 && (
          <Badge bg="danger" className="discount-badge">
            {Math.round(product.discountPercentage)}% OFF
          </Badge>
        )}
      </div>

      <Card.Body>
        <Card.Title className="fw-semibold">{product.title}</Card.Title>

        <div className="mb-2 text-warning">{renderStars(product.rating)}</div>

        <Card.Text className="text-muted small" style={{ height: '40px', overflow: 'hidden' }}>
          {product.description}
        </Card.Text>

        <div className="d-flex justify-content-between align-items-center mt-2">
          <div>
            <span className="fw-bold text-success">₹{discountedPrice}</span>{' '}
            <small className="text-muted text-decoration-line-through">₹{product.price}</small>
          </div>
          <Button variant="outline-primary" size="sm" onClick={() => addToCart(product)}>
            Add to Cart
          </Button>
        </div>

        <Button
          variant="link"
          size="sm"
          className="mt-2 p-0 text-decoration-none"
          onClick={() => alert('Details coming soon...')}
        >
          👁 View Details
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;

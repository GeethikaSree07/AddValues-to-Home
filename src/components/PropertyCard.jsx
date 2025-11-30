import React, { useContext } from 'react';
import { Card, Button } from 'react-bootstrap';
import PropertyContext from '../context/PropertyContext';

export default function PropertyCard({ item }) {
  const { state, dispatch } = useContext(PropertyContext);
  const isFav = state.favorites.includes(item.id);

  return (
    <Card className="h-100 shadow-sm">
      {item.image && <Card.Img variant="top" src={item.image} style={{ height: 160, objectFit: 'cover' }} />}
      <Card.Body className="d-flex flex-column">
        <Card.Title>{item.title || item.category}</Card.Title>
        <Card.Text className="flex-grow-1">{item.details}</Card.Text>
        <div className="d-flex justify-content-between align-items-center">
          <small className="text-muted">{item.costEstimate}</small>
          <div>
            <Button variant={isFav ? 'warning' : 'outline-primary'} size="sm" onClick={() => dispatch({ type: 'TOGGLE_FAV', payload: item.id })} className="me-2">{isFav ? '★' : '☆'}</Button>
            <Button variant="secondary" size="sm" href="#">View</Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

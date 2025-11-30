import React, { useContext } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import PropertyContext from '../context/PropertyContext';

export default function AdminPanel() {
  const { state, dispatch } = useContext(PropertyContext);

  return (
    <Container className="py-4">
      <h2>Admin</h2>
      <p>Curate property submissions</p>
      <Row className="g-3">
        {state.properties.length === 0 && <div className="p-3">No submissions yet</div>}
        {state.properties.map(p => (
          <Col key={p.id} md={4}>
            <div className="p-3 border rounded h-100 d-flex flex-column">
              <div className="flex-grow-1">
                <h5>{p.owner || 'Owner'}</h5>
                <div><strong>City:</strong> {p.city}</div>
                <div><small>Budget: {p.budget || '—'}</small></div>
              </div>
              <div className="mt-3 d-flex justify-content-between">
                <Button size="sm" variant="danger" onClick={() => dispatch({ type: 'REMOVE_PROPERTY', payload: p.id })}>Remove</Button>
                <Button size="sm" variant="primary" onClick={() => alert('Pretend we curated and added to recommendations')}>Add to Recommendations</Button>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

import React, { useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import CatalogItems from './components/CatalogItems';

function Catalog() {
  const [page, setPage] = useState('featured');
  return (
    <Container>
      <Row>
        <Col md={12} className="my-4 title-container">
          <button type="button" onClick={() => setPage('pants')}>Pants</button>
          <h3 className="page-title text-center">Pants</h3>
          <h3 className="page-subhead subhead text-center">Be what you wanna be in the pants you wanna be in</h3>
        </Col>
      </Row>
      <Row>
        <CatalogItems page={page} />
      </Row>
    </Container>
  );
}

export default Catalog;

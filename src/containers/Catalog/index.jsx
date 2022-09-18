import React, { useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import CatalogItems from './components/CatalogItems';


function Catalog() {
  const [page, setPage] = useState('featured');
  return (
    <Container>
      <Row className="top-container">
        <Col md={12} className="my-5 title-container">
          <button type="button" onClick={() => setPage('featured')}>Featured</button>
          <button type="button" onClick={() => setPage('pants')}>Pants</button>
          <button type="button" onClick={() => setPage('shirts')}>Shirts</button>
          <button type="button" onClick={() => setPage('flannels')}>Flannels</button>
          <button type="button" onClick={() => setPage('flannels')}>Bandanas</button>
          <button type="button" onClick={() => setPage('flannels')}>Hats</button>
          <button type="button" onClick={() => setPage('flannels')}>Shorts</button>
          <button type="button" onClick={() => setPage('flannels')}>Hoodies</button>
        </Col>
      </Row>
      <Row>
        <CatalogItems page={page} />
      </Row>
    </Container>
  );
}


export default Catalog;

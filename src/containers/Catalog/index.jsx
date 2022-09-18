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
          <button type="button" onClick={() => setPage('sunhats')}>Sun Hats</button>
          <button type="button" onClick={() => setPage('flannels')}>Flannels</button>
          <button type="button" onClick={() => setPage('jackets')}>Jackets</button>
          <button type="button" onClick={() => setPage('buckets')}>Buckets</button>
          <button type="button" onClick={() => setPage('shorts')}>Shorts</button>
          <button type="button" onClick={() => setPage('accessories')}>Accessories</button>   
          
          
        </Col>
      </Row>
      <Row>
        <CatalogItems page={page} />
      </Row>
    </Container>
  );
}


export default Catalog;

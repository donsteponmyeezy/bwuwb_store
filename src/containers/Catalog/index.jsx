import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import CatalogItems from './components/CatalogItems';

const Catalog = () => (
  <Container>
    <Row>
      <Col md={12} className="my-4 title-container">
        <h3 className="page-title text-center">Pants</h3>
        <h3 className="page-subhead subhead text-center">Be what you wanna be in the pants you wanna be in.
        </h3>
      </Col>
    </Row>
    <Row>
      <CatalogItems />
    </Row>
  </Container>
);

export default Catalog;

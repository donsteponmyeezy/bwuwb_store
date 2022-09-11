import React from 'react';
import { Col } from 'react-bootstrap';
import ProductItems from '@/shared/components/catalog/ProductItems';
import catalogLists from './catalog_lists';

const CatalogItems = (props) => (
  <Col md={12} lg={12}>
    <ProductItems items={catalogLists.pants} />
  </Col>
);

export default CatalogItems;

import React from 'react';
import { Col } from 'react-bootstrap';
import ProductItems from '@/shared/components/catalog/ProductItems';
import catalogLists from './catalog_lists';

function CatalogItems(props) {
  const holder = props.page;
  switch (props.page) {
    case 'pants': holder = catalogLists.pants;
    break;
    default: holder = catalogLists.featured;
  }
  return (
    <Col md={12} lg={12}>
      <ProductItems items={holder} />
    </Col>
  );
}

export default CatalogItems;

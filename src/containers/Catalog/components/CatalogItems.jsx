import React from 'react';
import { Col } from 'react-bootstrap';
import ProductItems from '@/shared/components/catalog/ProductItems';
import catalogLists from './catalog_lists';


export default function CatalogItems(props) {
  const page = props.page;
  let holder;
  switch (page) {
    case 'pants': holder = catalogLists.pants;
    break;
    case 'shirts': holder = catalogLists.shirts;
    break;
    case 'flannels': holder = catalogLists.flannels;
    break;
    default: holder = catalogLists.featured;
  }
  return (
    <Col md={12} lg={12}>
      <ProductItems items={holder} />
    </Col>
  );
}



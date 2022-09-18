import React from 'react';
import { Col } from 'react-bootstrap';
import ProductItems from '@/shared/components/catalog/ProductItems';
import catalogLists from './catalog_lists';


export default function CatalogItems(props) {
  const { page } = props;
  let holder;
  switch (page) {
    case 'accessories': holder = catalogLists.accessories;
    break;
    case 'bags': holder = catalogLists.bags;
    break;
    case 'bandanas': holder = catalogLists.bandanas;
    break;
    case 'buckets': holder = catalogLists.buckets;
    break;
    case 'featured': holder = catalogLists.featured;
    break;
    case 'flannels': holder = catalogLists.flannels;
    break;
    case 'jackets': holder = catalogLists.jackets;
    break;
    case 'overalls': holder = catalogLists.overalls;
    break;
    case 'pants': holder = catalogLists.pants;
    break;
    case 'shirts': holder = catalogLists.shirts;
    break;
    case 'shorts': holder = catalogLists.shorts;
    break; 
    case 'sunhats': holder = catalogLists.sunhats;
    break;
    default: holder = catalogLists.featured;
  }
  return (
    <Col md={12} lg={12}>
      <ProductItems items={holder} />
    </Col>
  );
}



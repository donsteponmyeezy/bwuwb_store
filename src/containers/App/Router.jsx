import React from 'react';
import { Route, Switch } from 'react-router-dom';
import styled from 'styled-components';
import { colorBackgroundBody } from '@/utils/palette';
import { paddingLeft } from '@/utils/directions';
import Layout from '../Layout/index';
import MainWrapper from './MainWrapper';
import Home from '../Example/index';
import ExamplePageTwo from '../ExampleTwo/index';
import Catalog from '../Catalog/index';
import MaterialForm from '../MaterialForm/index';
import Cart from '../Cart/index';

const Pages = () => (
  <Switch>
    <Route path="/pages/one" component={Home} />
    <Route path="/pages/two" component={ExamplePageTwo} />
  </Switch>
);

const wrappedRoutes = () => (
  <div>
    <Layout />
    <ContainerWrap>
      <Route path="/pages" component={Pages} />
    </ContainerWrap>
  </div>
);

const Router = () => (
  <MainWrapper>
    <main>
      <Switch>
        <Route exact path="/shop" component={Catalog} />
        <Route exact path="/log_in" component={Catalog} />
        <Route exact path="/application" component={MaterialForm} />
        <Route exact path="/cart" component={Cart} />
        <Route path="/" component={Home} />


      </Switch>
    </main>
  </MainWrapper>
);

export default Router;

// region STYLES

const ContainerWrap = styled.div`
  padding-top: 90px;
  min-height: 100vh;
  transition: padding-left 0.3s;

  ${paddingLeft}: 0;

  background: ${colorBackgroundBody};

  @media screen and (min-width: 576px) {
    ${paddingLeft}: 250px;
  }

  @media screen and (max-width: 576px) {
    padding-top: 150px;
  }
`;

// endregion

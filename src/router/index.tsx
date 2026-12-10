// MODULE
import { lazy } from 'react';
import { useRoutes } from 'react-router-dom';
// LAYOUT
const Layout = lazy(() => import('../components/Layout/Layout'));
// PAGE
const Main = lazy(() => import('../pages/Main/Main'));
const CoffeeProducts = lazy(() => import('../pages/CoffeeProducts/CoffeeProducts'));
const Error = lazy(() => import('../pages/Error'));

const Router = () =>
  useRoutes([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: '/',
          element: <Main />,
        },
        {
          path: 'coffee-products/:coffee',
          element: <CoffeeProducts />,
        },
      ],
    },
    {
      path: '*',
      element: <Error />,
    },
  ]);

export default Router;

// MODULE
import { useEffect, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
// STORE
import { useHostnameStore } from './store/commonStore';
// COMPONENT
import Loading from './components/Loading/Loading';
import Router from './router';

function App() {
  const location = useLocation();
  const { useHostname, setUseHostname } = useHostnameStore();
  // useEffect(() => {
  //   setUseHostname(window.location.hostname === 'localhost');
  // }, [useHostname]);
  return (
    <Suspense fallback={<Loading />}>
      <Router />
    </Suspense>
  );
}

export default App;

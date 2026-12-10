// MODULE
import { useEffect } from 'react';
// STORE
import { useExtraStore } from '../../store/modalStore';
import { useScrollStore } from '../../store/scrollStore';
// UTIL
import { setObserverElements } from '../../util/scrollObserve';
// COMPONENT
import ExtractionModal from '../../components/ExtractionModal/ExtractionModal';
import Home from '../../components/Main/Section1/Home';
import WhatsReserve from '../../components/Main/Section2/WhatsReserve';
import Extraction from '../../components/Main/Section3/Extraction';
import Coffee from '../../components/Main/Section4/Coffee';
import KakaoMap from '../../components/Main/Section5/KakaoMap';

const Main = () => {
  const useExtra = useExtraStore((state) => state.useExtra);
  const setUseExtra = useExtraStore((state) => state.setUseExtra);
  const setUseScrollEffect = useScrollStore((state) => state.setUseScrollEffect);

  const handleCloseModal = () => {
    setUseExtra(-1);
  };
  useEffect(() => {
    const observer = setObserverElements('#effect_target', (_entry, _observer, isIntersecting) => {
      setUseScrollEffect(isIntersecting);
    });

    return () => observer.disconnect();
  }, [setUseScrollEffect]);
  return (
    <>
      {useExtra !== -1 ? (
        <div className="modal_bg">
          <ExtractionModal index={useExtra} close={handleCloseModal} />
        </div>
      ) : null}
      <Home />
      <div id="effect_target"></div>
      <WhatsReserve />
      <Extraction />
      <Coffee />
      <KakaoMap />
    </>
  );
};

export default Main;

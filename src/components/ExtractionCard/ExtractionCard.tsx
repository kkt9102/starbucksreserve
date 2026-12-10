// STORE
import { useExtraStore } from '../../store/modalStore';
import { useHostnameStore } from '../../store/commonStore';
// JSON
// @ts-ignore -- JSON module resolution is not enabled in the current TypeScript configuration.
import CoffeeData from '../../data/CoffeeExtraction.json';
// TYPE

const ExtractionCard = ({ detail }: any) => {
  const { useExtra, setUseExtra } = useExtraStore();
  const { useHostname } = useHostnameStore();
  const handleModalPopupOpen = (index: number) => {
    setUseExtra(index === useExtra ? -1 : index);
  };

  const coffeeData = CoffeeData.ExtractionCard;

  const data = detail === undefined ? coffeeData : detail;
  return (
    <ul className="flex flex_jc_sb">
      {data.map((card: any, index: number) => {
        const pathUrl = card.img.replace('../../', '');
        return (
          <li
            key={index}
            className={`relative flex flex_jc_c cursor_p ${index === useExtra ? 'active' : ''}`}
            onClick={() => (detail === undefined ? handleModalPopupOpen(index) : undefined)}
          >
            <div className="card_top ">
              <div className="img_box">
                <img
                  src={useHostname ? `/starbucksreserve/${pathUrl}` : `${process.env.REACT_APP_IMAGE_URL}${pathUrl}`}
                  alt=""
                />
              </div>
            </div>
            <div className="card_bottom">
              <div className="card_tit ">{card.name}</div>
              <div className="card_bottom txt_box">
                <div className="sub_txt">{card.txt}</div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default ExtractionCard;

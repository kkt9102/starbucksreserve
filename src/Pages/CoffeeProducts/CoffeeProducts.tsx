// MODULE
import { useParams } from 'react-router-dom';
// RECOIL STATE
// STORE
import { useHostnameStore } from '../../store/commonStore';
// COMPONENT
import SubHeader from '../../components/SubHeader/SubHeader';
import ExtractionCard from '../../components/ExtractionCard/ExtractionCard';
// JSON
// @ts-ignore -- JSON module resolution is not enabled in the current TypeScript configuration.
import CoffeeInfo from '../../data/CoffeeDetail.json';
// @ts-ignore -- JSON module resolution is not enabled in the current TypeScript configuration.
import CoffeeData from '../../data/CoffeeExtraction.json';
// TYPE
type CoffeeInfoType = {
  ko_name: string;
  en_name: string;
  url: string;
  img: string;
  origin: string;
  tasting_notes: string;
  enjoy_with: string;
  processing_method: string;
  body: number;
  acidity: number;
  coffee_story: string;
  extraction: number[];
};

const CoffeeProducts = () => {
  const { useHostname } = useHostnameStore();
  const { coffee } = useParams();

  const coffeeInfo = CoffeeInfo.coffee.filter((item: CoffeeInfoType) => item.url === coffee);
  const selectedItems = coffeeInfo[0].extraction.map((index: number) => CoffeeData.ExtractionCard[index]);
  const pathUrl = coffeeInfo[0].img.replace('../../', '');
  return (
    <div className="coffee_product">
      <SubHeader ko_name={coffeeInfo[0].ko_name} en_name={coffeeInfo[0].en_name} />
      <div className="coffee_body flex flex_jc_sb">
        <div className="img_box">
          <img
            src={useHostname ? `/starbucksreserve/${pathUrl}` : `${process.env.REACT_APP_IMAGE_URL}${pathUrl}`}
            alt={coffeeInfo[0].ko_name}
          />
        </div>
        <div className="coffee_info">
          <div className="coffee_origin deco_txt flex">
            <span className="key_title">원산지&ensp;:</span>
            <span className="origin_location">{coffeeInfo[0].origin}</span>
          </div>
          <div className="coffee_info_chart">
            <div className="tasting flex flex_dir_c">
              <div className="key">Tasting Notes</div>
              <div className="value">{coffeeInfo[0].tasting_notes}</div>
            </div>
            <div className="enjoy flex flex_dir_c">
              <div className="key">Enjoy With</div>
              <div className="value">{coffeeInfo[0].enjoy_with}</div>
            </div>
            <div className="methods flex flex_dir_c">
              <div className="key">Processing Method</div>
              <div className="value">{coffeeInfo[0].processing_method}</div>
            </div>
            <div className="body_score flex flex_dir_c">
              <div className="key">Body</div>
              <div className="value">
                {Array.from(Array(coffeeInfo[0].body), (x) => (
                  <svg width="70" height="67" viewBox="0 0 70 67" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M48.0437 40.6616L47.7491 40.8748L47.8612 41.2208L55.6385 65.2183L35.2947 50.3775L35.0005 50.1629L34.706 50.377L14.2866 65.2223L22.0651 41.2208L22.1771 40.8754L21.8833 40.6621L1.53961 25.8907H26.7474H27.1106L27.2229 25.5452L35 1.61756L42.7771 25.5452L42.8894 25.8907H43.2526H68.4561L48.0437 40.6616Z"
                      fill="#976D3F"
                      stroke="#976D3F"
                    />
                  </svg>
                ))}
                {Array.from(Array(5 - coffeeInfo[0].body), (x) => (
                  <svg
                    className="none_fill"
                    width="70"
                    height="67"
                    viewBox="0 0 70 67"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M48.0437 40.6616L47.7491 40.8748L47.8612 41.2208L55.6385 65.2183L35.2947 50.3775L35.0005 50.1629L34.706 50.377L14.2866 65.2223L22.0651 41.2208L22.1771 40.8754L21.8833 40.6621L1.53961 25.8907H26.7474H27.1106L27.2229 25.5452L35 1.61756L42.7771 25.5452L42.8894 25.8907H43.2526H68.4561L48.0437 40.6616Z"
                      fill="#976D3F"
                      stroke="#976D3F"
                    />
                  </svg>
                ))}
              </div>
            </div>
            <div className="acidity_score flex flex_dir_c">
              <div className="key">Acidity</div>
              <div className="value">
                {Array.from(Array(coffeeInfo[0].acidity), (x) => (
                  <svg width="70" height="67" viewBox="0 0 70 67" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M48.0437 40.6616L47.7491 40.8748L47.8612 41.2208L55.6385 65.2183L35.2947 50.3775L35.0005 50.1629L34.706 50.377L14.2866 65.2223L22.0651 41.2208L22.1771 40.8754L21.8833 40.6621L1.53961 25.8907H26.7474H27.1106L27.2229 25.5452L35 1.61756L42.7771 25.5452L42.8894 25.8907H43.2526H68.4561L48.0437 40.6616Z"
                      fill="#976D3F"
                      stroke="#976D3F"
                    />
                  </svg>
                ))}
                {Array.from(Array(5 - coffeeInfo[0].acidity), (x) => (
                  <svg
                    className="none_fill"
                    width="70"
                    height="67"
                    viewBox="0 0 70 67"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M48.0437 40.6616L47.7491 40.8748L47.8612 41.2208L55.6385 65.2183L35.2947 50.3775L35.0005 50.1629L34.706 50.377L14.2866 65.2223L22.0651 41.2208L22.1771 40.8754L21.8833 40.6621L1.53961 25.8907H26.7474H27.1106L27.2229 25.5452L35 1.61756L42.7771 25.5452L42.8894 25.8907H43.2526H68.4561L48.0437 40.6616Z"
                      fill="#976D3F"
                      stroke="#976D3F"
                    />
                  </svg>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="line"></div>
      <div className="coffee_footer flex flex_jc_sb">
        <div className="proposal_extra">
          <p className="section_tit deco_txt flex">추천드리는 추출방식</p>
          <div className="extra_card detail_view">
            <ExtractionCard detail={selectedItems} />
          </div>
        </div>
        <div className="coffee_story">
          <p className="section_tit deco_txt flex">커피 스토리</p>
          <div className="contents">{coffeeInfo[0].coffee_story}</div>
        </div>
      </div>
    </div>
  );
};

export default CoffeeProducts;

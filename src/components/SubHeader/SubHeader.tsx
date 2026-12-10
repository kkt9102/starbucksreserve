// MODULE
import { useNavigate } from 'react-router-dom';

const SubHeader = ({ ko_name, en_name }: { ko_name: string; en_name: string }) => {
  const navigate = useNavigate();
  return (
    <div className="sub_header">
      <div className="history_back absolute cursor_p" onClick={() => navigate(-1)}>
        <svg width="25" height="29" viewBox="0 0 25 29" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M23 2L2.53024 13.6305C1.85559 14.0139 1.85559 14.9861 2.53024 15.3695L23 27"
            stroke="#976D3F"
            stroke-width="4"
            stroke-linecap="round"
          />
        </svg>
      </div>
      <div className="cont flex flex_dir_c flex_jc_c flex_ai_c">
        <div className="ko_name">{ko_name}</div>
        <div className="en_name">{en_name}</div>
      </div>
    </div>
  );
};

export default SubHeader;

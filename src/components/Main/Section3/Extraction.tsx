// MODULE
// COMPONENT
import ExtractionCard from '../../ExtractionCard/ExtractionCard';

const Extraction = () => {
  return (
    <div className="section_view re_sc_2 relative" id="focus_3">
      <div className="page_title">
        <div className="img_box">
          <img src={`${process.env.PUBLIC_URL}/assets/images/section_3_tit.png`} alt="" />
        </div>
      </div>
      <div className="extra_card">
        <ExtractionCard />
      </div>
    </div>
  );
};

export default Extraction;

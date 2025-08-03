import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import React from "react";
import Slider from "react-slick";

function Carousel() {
  const settings = {
    className: "",
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    autoplay:true,
    speed:400
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div>
          <img src="https://cdn.pixabay.com/photo/2020/07/23/07/10/market-5430564_1280.jpg" alt="" height={'400px'} width={'100%'} style={{objectFit:'cover',objectPosition:"center"}} />
          {/* <h3>1</h3> */}
        </div>
        <div>
          {/* <h3>2</h3> */}
          <img src="https://cdn.pixabay.com/photo/2016/11/22/19/08/hangers-1850082_1280.jpg" alt="" height={'400px'} width={'100%'} style={{objectFit:'cover',objectPosition:"center"}} />
          <p>Hello</p>
        </div>
        <div>
         <img src="https://cdn.pixabay.com/photo/2018/04/23/20/56/store-3345483_1280.jpg" alt="" height={'400px'} width={'100%'} style={{objectFit:'cover',objectPosition:"center"}} />
          <p>See ....</p>
          <p>Height is adaptive</p>
        </div>
        <div>
          <img src="https://cdn.pixabay.com/photo/2018/04/13/11/14/shoes-3316260_1280.jpg" alt="" height={'400px'} width={'100%'}style={{objectFit:'cover',objectPosition:"center"}} />
        </div>
        <div>
          <img src="https://cdn.pixabay.com/photo/2014/11/17/20/38/market-535206_1280.jpg" alt="" height={'400px'} width={'100%'} style={{objectFit:'cover',objectPosition:"center"}}/>
        </div>
        <div>
          <img src="https://cdn.pixabay.com/photo/2019/07/22/08/59/market-4354598_1280.jpg" alt="" height={'400px'} width={'100%'} style={{objectFit:'cover',objectPosition:"center"}} />
        </div>
      </Slider>
    </div>
  );
}

export default Carousel;

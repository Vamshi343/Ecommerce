import React from "react"; 
import Slider from "react-slick";
import './ProductCarousel.css';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

function ProductCarousel({ images }) {
  const settings = {
  dots: true,
  lazyLoad: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  initialSlide: 0,
  arrows: true,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />
};


  function PrevArrow({ onClick }) {
  return (
    <div className="custom-arrow prev-arrow" onClick={onClick}>
      <FaArrowLeft />
    </div>
  );
}

function NextArrow({ onClick }) {
  return (
    <div className="custom-arrow next-arrow" onClick={onClick}>
      <FaArrowRight />
    </div>
  );
}

  return (
    <div className="slider-container w-100">
      <Slider {...settings}>
        {images && images.length > 0 && images.map((img, index) => (
          <div key={index} className="carousel-image-wrapper d-flex justify-content-center align-items-center">
            <img
              src={img}
              alt={`product-${index}`}
              className="carousel-image"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default ProductCarousel;

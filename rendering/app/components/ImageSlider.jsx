"use client";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

export default function ImageSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  return (
    <Slider {...settings}>
      <Image
        src="/images/listingimage1.webp"
        alt="Image 1"
        width={600}
        height={400}
      />
      <Image
        src="/images/listingimage2.webp"
        alt="Image 2"
        width={600}
        height={400}
      />
      <Image
        src="/images/listingimage3.webp"
        alt="Image 3"
        width={600}
        height={400}
      />
    </Slider>
  );
}

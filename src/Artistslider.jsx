import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function ArtistSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0px",
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: true,
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-10">
      <Slider {...settings} className="artist-slider">

        {/* Slide 1 */}
        <div className="p-6 text-center slider-card">
          <img
            src="/artist-pic.jpg"
            alt="Artist"
            className="w-48 h-48 object-cover rounded-full mx-auto mb-4 shadow-lg"
          />
          <h2 className="text-3xl font-bold text-orange-900">Travid King</h2>
          <p className="text-lg text-gray-700 mt-2">Realistic & Emotional Art</p>
        </div>

        {/* Slide 2 */}
        <div className="p-6 text-center slider-card ">
          <h2 className="text-3xl font-bold text-orange-900 mb-3">About Me</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            I am an artist who captures emotions through art.
            Inspired by nature and everyday moments.
          </p>
        </div>

        {/* Slide 3 */}
        <div className="p-6 text-center slider-card">
          <h2 className="text-3xl font-bold text-orange-900 mb-4">Art Skills</h2>
          <ul className="text-gray-700 text-lg space-y-2">
            <li>🎨 Portrait Sketching</li>
            <li>🖌️ Acrylic Painting</li>
            <li>🖥️ Digital Illustration</li>
            <li>🖼️ Oil on Canvas</li>
          </ul>
        </div>

        {/* Slide 4 */}
        <div className="p-6 text-center slider-card">
          <h2 className="text-3xl font-bold text-orange-900 mb-3">Available for Commissions</h2>
          <p className="text-gray-700 text-lg">
            Custom Portraits • Canvas Art • Digital Artworks
          </p>
          <div className="mt-4 space-y-1 text-lg text-gray-800">
            <p>📧 travidart@gmail.com</p>
            <p>📸 @royalart_travi</p>
            <p>📞 98765 43210</p>
          </div>
        </div>

      </Slider>

 
      
    </div>
  );
}

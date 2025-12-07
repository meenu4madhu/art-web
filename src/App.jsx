import React from 'react';
import './index.css'
import Slider from './Slider';
import { Parallax } from 'react-parallax';
import ArtistSlider from './Artistslider';
import Marquee  from 'react-fast-marquee';
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { RiFacebookCircleLine } from "react-icons/ri";
import { RiTwitterXLine } from "react-icons/ri";
import { FiTwitter } from "react-icons/fi";
import { CiYoutube } from "react-icons/ci";
import { FaYahoo } from "react-icons/fa";
import { RiThreadsFill } from "react-icons/ri";
import { RiChatThreadLine } from "react-icons/ri";



function App() {
  const sliders=[
      {
        id:"slider1",
        images:[
          "./img1.jpg",
          "./img2.jpg",
          "./img3.jpg",
          "./img4.jpeg",
        ],
        direction:"left",
      },
       {
        id:"slider2",
        images:[
         "./img5.jpeg",
          "./img6.jpeg",
          "./img7.jpeg",
          "./img8.jpeg",
        ],
        direction:"right",
      },
       {
        id:"slider3",
        images:[
         "./img9.jpeg",
          "./img10.jpeg",
          "./img11.jpeg",
          "./img12.jpeg",
        ],
        direction:"left",
      },

    ]

  return (
   
    <>
     {/* HERO SECTION */}
      <div className="relative min-h-screen">
        
        {/* Background video */}
        <video autoPlay loop muted className="bg-video absolute top-0 left-0">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        

        {/* Overlay text */}
        <div className="overlay-content">
          <h1
            style={{ fontFamily: 'Italianno', fontSize: '200px', textShadow: "2px 2px 2px black, 4px 4px 4px black" }}
            className="text-orange-900 "
          >
            RoyalArt
          </h1>

          <p
            style={{ fontFamily: 'Italianno' , textShadow: " 4px 4px 4px black"}}
            className="text-orange-700 text-3xl "
          >
            Capturing emotions through art.
          </p>
        </div>

      </div>

       {/* NEXT SECTION */}
      <section className="bg-white p-10">
        <h2 className="text-4xl font-bold text-center">Art Gallery</h2>
        <p className="text-center mt-2">Art that speaks without words...</p>
      
        </section>
        
       <section className='sliders-container'>
        {
           sliders.map((slider)=>(<Slider
           key={slider.id}
           id={slider.id}
           images={slider.images}
           direction={slider.direction}
           />))
        }
       </section>
       {/* artist section */}
       <div className="h-screen w-full bg-fixed bg-center bg-cover bg-no-repeat bg-[url('/artist.jpg')] flex flex-col justify-center items-center">
  <h1 className="text-red-900 text-5xl p-20" style={{ textShadow: " 4px 4px 4px white"}}>Artist</h1>
  <ArtistSlider/>
</div>
{/* contact section */}
<div className="overflow-hidden w-full py-4 flex justify-end bg-black">
  <div className="marquee text-white">
    <a className="text-6xl mx-20" href="https://www.whatsapp.com/"><FaWhatsapp /></a>
    <a className="text-6xl mx-20" href="https://www.whatsapp.com/"><FaInstagram /></a>
    <a className="text-6xl mx-20" href="https://www.whatsapp.com/"><RiFacebookCircleLine /></a>
    <a className="text-6xl mx-20" href="https://www.whatsapp.com/"><RiTwitterXLine /></a>
    <a className="text-6xl mx-20" href="https://www.whatsapp.com/"><FiTwitter /></a>
    <a className="text-6xl mx-20" href="https://www.whatsapp.com/"><CiYoutube /></a>
    <a className="text-6xl mx-20" href="https://www.whatsapp.com/"><FaYahoo /></a>
    <a className="text-6xl mx-20" href="https://www.whatsapp.com/"><RiThreadsFill /></a>
    <a className="text-6xl mx-20" href="https://www.whatsapp.com/"><RiChatThreadLine /></a>
    
    
  </div>
</div>
<footer>
   <div className="container mx-auto text-center">
        <p className="text-lg font-semibold">© 2025 Royal Arts</p>
        <p className="text-sm mt-1">All rights reserved.</p>
      </div>
</footer>
 
    </>
  )
}

export default App

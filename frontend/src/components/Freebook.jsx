import React from "react";
import list from "../list.json";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from "./Cards";

function Freebook() {
  const filteredBooks = list.filter((book) => book.category === "Free");

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <div className="max-w-screen-2xl mx-auto md:px-20 px-4 flex flex-col">
        <h1 className="font-bold text-xl pt-2">Free Books</h1>
        <p className="text-sm text-gray-600">
          Free books offer many opportunities for learning and enjoyment.
          Have a great time exploring them!
        </p>
      </div>

      {/* SLIDER FIXED SECTION */}
      <div className="w-full mt-6 px-4">
        <Slider {...settings}>
          {filteredBooks.map((book) => (
            <Cards
              Book={{ ...book, title: book.name }}
              key={book.id}
            />
          ))}
        </Slider>
      </div>
    </>
  );
}

export default Freebook;

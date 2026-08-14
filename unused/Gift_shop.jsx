import React from 'react';
import '../component/css/New.css';


export default function Gift_shop() {
  const offers = [
    {
      title: "Gifts For Her",
      image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw154c5fbc/HHH%2034.webp",
      link: "#"
    },
    {
      title: "Gifts For Him",
      image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw430cdc83/HHH%2035.webp",
      link: "#"
    },
    {
      title: "Gifts For Hosts",
      image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw8703df71/HHH%2036.webp",
      link: "#"
    },
    {
      title: "Gift For Everyone",
      image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw32b685bc/HHH%2032.webp",
      link: "#"
    }
  ];

  const offers2 = [
    {
      title: "Body Care",
      image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw82e45ad9/GGG%2032.webp",
      link: "#"
    },
    {
      title: "Candles",
      image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw6de9bab9/GGG%2033.webp",
      link: "#"
    },
    {
      title: "Hand Soaps",
      image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw37cf7b8a/GGG%2035.webp",
      link: "#"
    },
    {
      title: "Men's",
      image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw9df28141/GGG%2039.webp",
      link: "#"
    }
  ];


  return (
    <div className="top-offers">
      
      <h2>Festive Gift</h2>
      <p>Too good to pass up! Shop our best offers now.</p>
      <div className="offer-grid">
        {offers.map((offer, index) => (
          <div className="offer-item" key={index}>
            <a href={offer.link}>
              <img src={offer.image} alt={offer.title} />
              <h4>{offer.title}</h4>
            </a>
          </div>
        ))}
      </div>
      <br />
      <br />
      <div className="offer-grid">
        {offers2.map((offer, index) => (
          <div className="offer-item" key={index}>
            <a href={offer.link}>
              <img src={offer.image} alt={offer.title} />
              <h4>{offer.title}</h4>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

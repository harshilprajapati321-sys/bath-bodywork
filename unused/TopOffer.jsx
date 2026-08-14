import React from 'react';
import '../component/css/TopOffer.css';

export default function TopOffer() {
    const offers = [
        {
            title: "All Candles",
            image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-bathandbody_storefront_catalog/default/dw189b3757/EEE%2050.webp", 
            link: "#"

        },
        {
            title: "Body Care",
            image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-bathandbody_storefront_catalog/default/dwefd68145/GGG%2059.webp",
            link: "#"
        },
        {
            title: "Online Only!",
            image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-bathandbody_storefront_catalog/default/dwadc32d48/GIV%2048.webp",
            link: "#"
        },
        {
            title: "Travel Size",
            image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-bathandbody_storefront_catalog/default/dwbbc5f88d/EEE%2005.webp",
            link: "#"
        }
    ];

    const offers2 = [
        {
            title: "Perfume & Colonge",
            image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-bathandbody_storefront_catalog/default/dw68e1fcd1/HHH%2076.webp", 
            link: "#"

        },
        {
            title: "Hand Soaps",
            image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-bathandbody_storefront_catalog/default/dw2996fdc1/EEE%2002.webp",
            link: "#"
        },
        {
            title: "Gift Sets",
            image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-bathandbody_storefront_catalog/default/dw982e4429/HIM%2069.webp",
            link: "#"
        },
        {
            title: "Accesoris",
            image: "https://www.bathandbodyworks.in/on/demandware.static/-/Sites-bathandbody_storefront_catalog/default/dwb72234b5/EEE%2007.webp",
            link: "#"
        }
    ];

    return (
        <div className="top-offers">
            <h2>Top Offers</h2>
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

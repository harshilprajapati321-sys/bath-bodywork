import React from 'react';
import '../component/css/Get_insp.css';


export default function Get_insp() {
  return (
    <div className="get-insp container">
      {/* Heading */}
      <h2 className="page-title">Get Inspired</h2>
      <hr />

      {/* Banner Image */}
      <div className="banner">
        <img
          src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dw9cfdd45c/images/getinspired.png"
          alt="Get Inspired Banner"
          className="img-fluid"
        />
      </div>

      {/* Subtitle */}
      <p className="subtitle text-center mt-3">
        Fresh ideas. Fun how-tos. Fragrance guides. It all starts here.
      </p>

      {/* Icon Grid */}
      <div className="icon-grid">
        <div className="icon-item">
          <img src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dw1c3830a2/images/BodyCare.svg" alt="Body Care" />
          <p>BODY CARE</p>
        </div>
        <div className="icon-item">
          <img src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dw2f1ed0c0/images/HomeFragrance.svg" alt="Home Fragrance" />
          <p>HOME FRAGRANCE</p>
        </div>
        <div className="icon-item">
          <img src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dwf2cce3fa/images/Seasonal.svg" alt="Seasonal" />
          <p>SEASONAL</p>
        </div>
        <div className="icon-item">
          <img src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dw9779a214/images/BehindtheScents.svg" alt="Behind the Scents" />
          <p>BEHIND THE SCENTS</p>
        </div>
        <div className="icon-item">
          <img src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dwb3844fc2/images/HandCare.svg" alt="Hand Care" />
          <p>HAND CARE</p>
        </div>
      </div>

      {/* === FEATURED SECTION === */}
      <div className="featured mt-5">
        <h3 className="section-title">
          <img
            src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dw1c3830a2/images/BodyCare.svg"
            alt="Featured Icon"
            className="title-icon"
          />
          FEATURED
        </h3>
        <hr />

        <div className="row mt-4">
          {/* Card 1 */}
          <div className="col-md-6 mb-4">
            <div className="featured-card">
              <img
                src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dwfb5328c7/GGG%2046.webp"
                alt="New Collection"
                className="img-fluid"
              />
              <div className="card-content">
                <h4>New Collection</h4>
                <p>Sweetest Song</p>
                <button className="read-btn">Read More</button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-6 mb-4">
            <div className="featured-card">
              <img
                src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw2ad20b46/GGG%2062.webp"
                alt="Fine Fragrance Mists"
                className="img-fluid"
              />
              <div className="card-content">
                <h4>Fine Fragrance Mists</h4>
                <p>Your signature scent might be one spritz away</p>
                <button className="read-btn">Read More</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row mt-4">
        {/* Card 1 */}
        <div className="col-md-6 mb-4">
          <div className="featured-card">
            <img
              src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw2f56a1d3/EEE%2057.webp"
              alt="New Collection"
              className="img-fluid"
            />
            <div className="card-content">
              <h4>Your Everyday Luxury Collection</h4>
              <p>Now In New Scents</p>
              <button className="read-btn">Read More</button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-6 mb-4">
          <div className="featured-card">
            <img
              src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dwe3d9e84b/EEE%2058.webp"
              alt="Fine Fragrance Mists"
              className="img-fluid"
            />
            <div className="card-content">
              <h4>Signature Scents</h4>
              <p>Your everyday routine deserves an upgrade</p>
              <button className="read-btn">Read More</button>
            </div>
          </div>
        </div>
        <div className="show-more text-center mt-4">
          <button className="show-more-btn">SHOW MORE FEATURED CONTENT</button>
        </div>
      </div>

      <div className="featured mt-5">
        <h3 className="section-title">
          <img
            src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dw1c3830a2/images/BodyCare.svg"
            alt="Featured Icon"
            className="title-icon"
          />
          Body Care
        </h3>
        <hr />
        <div className="row mt-4">
          {/* Card 1 */}
          <div className="col-md-6 mb-4">
            <div className="featured-card">
              <img
                src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dwb43bd0cc/image%205.png"
                alt="New Collection"
                className="img-fluid"
              />
              <div className="card-content">
                <h4>Our Skin Care Routine For Your Body</h4>
                <p>Sweetest Song</p>
                <button className="read-btn">Read More</button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-6 mb-4">
            <div className="featured-card">
              <img
                src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw5d52f7d0/wellnessB.webp"
                alt="Fine Fragrance Mists"
                className="img-fluid"
              />
              <div className="card-content">
                <h4>Wellness</h4>
                <p>Your signature scent might be one spritz away</p>
                <button className="read-btn">Read More</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row mt-4">
        {/* Card 1 */}
        <div className="col-md-6 mb-4">
          <div className="featured-card">
            <img
              src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dwd898f656/image%206.png"
              alt="New Collection"
              className="img-fluid"
            />
            <div className="card-content">
              <h4>Glowing Skin Gamechangers</h4>
              <p>Sweetest Song</p>
              <button className="read-btn">Read More</button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-6 mb-4">
          <div className="featured-card">
            <img
              src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw1d4aed56/image%207.png"
              alt="Fine Fragrance Mists"
              className="img-fluid"
            />
            <div className="card-content">
              <h4>Perfume vs. Fine Fragnance Mist</h4>
              <p>Your signature scent might be one spritz away</p>
              <button className="read-btn">Read More</button>
            </div>
          </div>
        </div>
      </div>
      <div className="featured mt-5">
        <h3 className="section-title">
          <img
            src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dw2f1ed0c0/images/HomeFragrance.svg"
            alt="Featured Icon"
            className="title-icon"
          />
          Home Fragnance
        </h3>
        <hr />
        <div className="row mt-4">
          {/* Card 1 */}
          <div className="col-md-6 mb-4">
            <div className="featured-card">
              <img
                src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dwbef7a647/image%209.png"
                alt="New Collection"
                className="img-fluid"
              />
              <div className="card-content">
                <h4>5 Rreasons You Need More Candles</h4>
                <p>Sweetest Song</p>
                <button className="read-btn">Read More</button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-6 mb-4">
            <div className="featured-card">
              <img
                src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw50c07089/image%2010.png"
                alt="Fine Fragrance Mists"
                className="img-fluid"
              />
              <div className="card-content">
                <h4>5 ways to Repurpose Bath & Body Works Products</h4>
                <p>Your signature scent might be one spritz away</p>
                <button className="read-btn">Read More</button>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="featured-card">
              <img
                src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw2cf10a97/image%2040.png"
                alt="New Collection"
                className="img-fluid"
              />
              <div className="card-content">
                <h4>How to Make Your Home Cozy</h4>
                <p>Sweetest Song</p>
                <button className="read-btn">Read More</button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-6 mb-4">
            <div className="featured-card">
              <img
                src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dwf92c2b28/image%2012.png"
                alt="Fine Fragrance Mists"
                className="img-fluid"
              />
              <div className="card-content">
                <h4>The Essential Guide:Wallflowers</h4>
                <p>Your signature scent might be one spritz away</p>
                <button className="read-btn">Read More</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="show-more text-center mt-4">
        <button className="show-more-btn">SHOW MORE FRAGNANCE CONTENT</button>
      </div>
      <div className="featured mt-5">
        <h3 className="section-title">
          <img
            src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dwb3844fc2/images/HandCare.svg"
            alt="Featured Icon"
            className="title-icon"
          />
          Hand Fragnance
        </h3>
        <hr />
        <div className="row mt-4">
          {/* Card 1 */}
          <div className="col-md-6 mb-4">
            <div className="featured-card">
              <img
                src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dwfdf7ef63/image%2021.png"
                alt="New Collection"
                className="img-fluid"
              />
              <div className="card-content">
                <h4>Q & A : HAND CARE ROUTINE</h4>
                <p>It start at the sink and goes beyond a dab of hand cream</p>
                <button className="read-btn">Read More</button>
              </div>
            </div>
          </div>

          {/* Card 2 */}

        </div>
      </div>
    </div>
  );
}

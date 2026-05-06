import React, { useEffect, useState } from 'react';
import './styles.css';
import data from './products.json';

export default function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    setProducts(data);
  }, []);

  const handleNavClick = (action) => {
  action();          // run scroll function
  setMenuOpen(false); // close menu
};
  /* AUTO CATEGORY LIST */
  const categories = [
    'All',
    ...new Set(products.map((item) => item.category))
  ];


  const filteredProducts = products.filter((item) => {
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      activeCategory === 'All' ||
      item.category === activeCategory;

    return matchSearch && matchCategory;
  });

  /* FUNCTIONS */

/* BUTTON FUNCTIONS */

/* Explore Menu */
const scrollToMenu = () => {
  document.querySelector('.grid')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
};
/* HOME → Scroll to top */
const scrollToHome = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

/* ABOUT SHOP → Scroll to footer */
const scrollToFooter = () => {
  document.querySelector('.footer')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
};
/* View Offers */
const showOffers = () => {
  setActiveCategory('All');

  /* Example offer items */
  setSearch('combo');

  document.querySelector('.grid')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
};

  return (
    <div className='app'>

      {/* NAVBAR */}
      <nav className='nav'>
        <h1 className='logo'>RedBite</h1>

        <div className='hamburger' onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        <ul className={menuOpen ? 'nav-links active' : 'nav-links'}>
           <li onClick={scrollToHome}>Home</li>
  <li onClick={scrollToFooter}>About Shop</li>
  <li onClick={scrollToMenu}>Explore Menu</li>
        </ul>
      </nav>

      {/* HERO */}
<header className='hero'>

  <div className='hero-left'>

    <div className='smoke-layer'></div>

    <h2>
      Taste the <span>Best Food</span> in Town
    </h2>

    <p>
      Fresh meals, fast delivery, and premium dining experience at RedBite.
    </p>

    
  <div className='hero-right'>
    <img
      src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
      alt="food"
    />
  </div>

    <div className='hero-buttons'>
      <button className='primary-btn' onClick={scrollToMenu}>Explore Menu</button>
      <button className='secondary-btn' onClick={showOffers}>View Offers</button>
    </div>

     </div>
   

</header>
<div className='hero-highlights'>

  <div className='highlight-card'>
    <h4>🔥 Fast Delivery</h4>
    <p>30 min or less</p>
  </div>

  <div className='highlight-card'>
    <h4>🍔 Fresh Food</h4>
    <p>Cooked daily</p>
  </div>

  <div className='highlight-card'>
    <h4>⭐ Top Rated</h4>
    <p>4.8+ reviews</p>
  </div>

</div>

{/* CATEGORY SECTION */}
<section className='categories'>
        {categories.map((cat) => (
          <button
            key={cat}
            className={
              activeCategory === cat
                ? 'cat-btn active-cat'
                : 'cat-btn'
            }
            onClick={() =>
              setActiveCategory(cat)
            }
          >
            {cat}
          </button>
        ))}
      </section>
       {/* SEARCH */}
    <div className='search-box'>
  <i className="fa fa-search search-icon"></i>

  <input
    className='search'
    type='text'
    placeholder='Search food, pizza, burger...'
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>


      {/* PRODUCTS */}
      <section className='grid'>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div className='card' key={item.id}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.price}</p>
            </div>
          ))
        ) : (
          <p className='no-result'>No food found 😢</p>
        )}
      </section>

      <footer className="footer">

  <div className="footer-grid">

    {/* BRAND */}
    <div className="footer-box">
      <h2 className="footer-logo">RedBite</h2>
      <p>Fresh meals, premium taste, fast delivery every day.</p>
    </div>

    {/* TIMING */}
    <div className="footer-box">
      <h3>Opening Hours</h3>
      <p><i className="fa fa-clock-o"></i> Mon - Fri : 9AM - 11PM</p>
      <p><i className="fa fa-clock-o"></i> Sat - Sun : 10AM - 12AM</p>
    </div>

    {/* LOCATION */}
    <div className="footer-box">
      <h3>Location</h3>
      <p><i className="fa fa-map-marker"></i> Ambattur, Chennai, Tamil Nadu</p>
      <p><i className="fa fa-phone"></i> +91 98765 43210</p>
    </div>

    {/* SOCIAL */}
    <div className="footer-box">
      <h3>Follow Us</h3>

      <div className="social-links">

        <a href="https://instagram.com" target="_blank" rel="noreferrer">
          <i className="fa fa-instagram"></i>
        </a>

        <a href="https://facebook.com" target="_blank" rel="noreferrer">
          <i className="fa fa-facebook"></i>
        </a>

        <a href="https://twitter.com" target="_blank" rel="noreferrer">
          <i className="fa fa-twitter"></i>
        </a>

        <a href="https://youtube.com" target="_blank" rel="noreferrer">
          <i className="fa fa-youtube-play"></i>
        </a>

      </div>
    </div>

  </div>

  <div className="footer-bottom">
    © 2026 RedBite. All Rights Reserved.
  </div>

</footer>

    </div>
  );
}




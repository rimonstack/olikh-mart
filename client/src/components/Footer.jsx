
import logo from "../assets/olikh-mart-logo-transparent.png";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-column footer-brand">
          <img
            src={logo}
            alt="OLIKH Mart Logo"
            className="footer-logo"
          />
          <p>
            Make your walls beautiful with OLIKH Mart.
            Discover unique wall decor and artistic designs
            to give your space a special touch.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/shop">Shop</a></li>
            <li><a href="/categories">Categories</a></li>
            <li><a href="/about">About Us</a></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div className="footer-column">
          <h3>Customer Support</h3>
          <ul>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/shipping-policy">Shipping Policy</a></li>
            <li><a href="/return-policy">Return Policy</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h3>Contact Information</h3>
          <ul className="footer-contact">
            <li>
              ✉️ <a href="mailto:olikhmart@gmail.com">olikhmart@gmail.com</a>
            </li>
            <li>
              📞 <a href="tel:+8801341833244">01341833244</a>
            </li>
            <li>📍 Sector 12, Uttara, Dhaka 1230, Bangladesh</li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-column footer-social-column">
          <h3>Follow Us</h3>
          <div className="footer-social">

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OLIKH Mart Facebook"
              className="facebook-icon"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.093 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.698 4.533-4.698 1.312 0 2.686.236 2.686.236v2.953h-1.513c-1.491 0-1.956.93-1.956 1.887v2.282h3.328l-.532 3.49h-2.796V24C19.612 23.093 24 18.1 24 12.073z"/>
              </svg>
            </a>

            <a
              href="https://www.tiktok.com/@olikh.mart"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OLIKH Mart TikTok"
              className="tiktok-icon"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.24V2h-3.1v13.67a2.9 2.9 0 1 1-2.9-2.9c.3 0 .59.05.87.13V9.73a6.1 6.1 0 1 0 5.13 6.02V8.8a7.9 7.9 0 0 0 4.63 1.5V7.2c-.29 0-.57-.04-.86-.1z"/>
              </svg>
            </a>

          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© 2026 OLIKH Mart. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

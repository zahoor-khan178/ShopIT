import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <footer className="itshop-footer">
      <div className="footer-container">
        
        {/* Bootstrap row: handles mobile centering, snaps to left-aligned on laptops (md screens and up) */}
        <div className="row gy-4 text-center text-md-start justify-content-between">
          
          {/* Column 1: Brand & About */}
          <div className="col-12 col-md-6 col-lg-4 footer-col footer-about">
            <h3 className="footer-logo">
              Shop<span>IT</span>
            </h3>
            <p className="footer-desc">
              Your ultimate destination for premium tech, high-performance gadgets, and PC components. 
              We deliver cutting-edge hardware straight to your doorstep.
            </p>
          </div>

          {/* Column 2: Categories Info */}
          <div className="col-12 col-sm-6 col-md-3 col-lg-2 footer-col">
            <h4 className="footer-title">Shop Categories</h4>
            <ul className="footer-info-list">
              <li><Link to="/search?category=Laptops">Laptops & PCs</Link></li>
              <li><Link to="/search?category=Components">PC Components</Link></li>
              <li><Link to="/search?category=Gaming">Gaming Gear</Link></li>
              <li><Link to="/search?category=Accessories">Accessories</Link></li>
            </ul>
          </div>

          {/* Column 3: Customer Support Info */}
          <div className="col-12 col-sm-6 col-md-3 col-lg-2 footer-col">
            <h4 className="footer-title">Customer Support</h4>
            <ul className="footer-info-list">
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/shipping-policy">Shipping & Returns</Link></li>
              <li><Link to="/warranty">Warranty Info</Link></li>
              <li><Link to="/faq">FAQs & Help</Link></li>
            </ul>
          </div>

          {/* Column 4: Newsletter Info */}
          <div className="col-12 col-md-6 col-lg-3 footer-col footer-newsletter-info">
            <h4 className="footer-title">Stay Updated</h4>
            <p className="footer-desc">
              We regularly share special offers, component updates, product giveaways, and hardware-deals with our community of tech enthusiasts.
            </p>
          </div>

        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom">
        {/* Dynamic responsive layout changing stacking order natively */}
        <div className="footer-bottom-content d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <p className="mb-0">&copy; {new Date().getFullYear()} ITShop. All rights reserved.</p>
          
          <div className="footer-bottom-info">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span className="separator">|</span>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
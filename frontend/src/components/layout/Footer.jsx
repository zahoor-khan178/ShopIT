
const Footer = () => {
  return (
    <footer className="itshop-footer">
      <div className="footer-container">
        
        {/* Column 1: Brand & About */}
        <div className="footer-col footer-about">
          <h3 className="footer-logo">Shop<span>IT</span></h3>
          <p className="footer-desc">
            Your ultimate destination for premium tech, high-performance gadgets, and PC components. We deliver cutting-edge hardware straight to your doorstep.
          </p>
        </div>

        {/* Column 2: Categories Info */}
        <div className="footer-col">
          <h4 className="footer-title">Shop Categories</h4>
          <ul className="footer-info-list">
            <li>Laptops & PCs</li>
            <li>PC Components</li>
            <li>Gaming Gear</li>
            <li>Accessories</li>
          </ul>
        </div>

        {/* Column 3: Customer Support Info */}
        <div className="footer-col">
          <h4 className="footer-title">Customer Support</h4>
          <ul className="footer-info-list">
            <li>Contact Us</li>
            <li>Shipping & Returns</li>
            <li>Warranty Info</li>
            <li>FAQs & Help</li>
          </ul>
        </div>

        {/* Column 4: Newsletter Info */}
        <div className="footer-col footer-newsletter-info">
          <h4 className="footer-title">Stay Updated</h4>
          <p className="footer-desc">
            We regularly share special offers, component updates, product giveaways, and hardware-deals with our community of tech enthusiasts.
          </p>
        </div>

      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; {new Date().getFullYear()} ITShop. All rights reserved.</p>
          <div className="footer-bottom-info">
            <span>Privacy Policy</span>
            <span className="separator">|</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;













































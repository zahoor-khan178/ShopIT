
const Footer = () => {
  return (
    <footer className="itshop-footer">
      <div className="footer-container">
        
        {/* Column 1: Brand & About */}
        <div className="footer-col footer-about">
          <h3 className="footer-logo">IT<span>Shop</span></h3>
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












































// import { useState } from 'react';
// import { Link } from "react-router-dom";
// import toast from 'react-hot-toast'; // 1. Import the toast function

// const Footer = () => {
//   const [email, setEmail] = useState('');

//   const handleSubscribe = (e) => {
//     e.preventDefault();
//     // Handle newsletter subscription logic here (e.g., API call)
    
//     // 2. Replaced the generic native alert with a success toast notification
//     toast.success(`Thank you for subscribing with: ${email}`, {
//       position: 'bottom-right', // Optional styling configuration
//       duration: 4000,
//       style: {
//         background: '#1e293b',  // Matches your dark footer theme
//         color: '#f8fafc',
//         border: '1px solid rgba(255, 255, 255, 0.1)'
//       },
//       iconTheme: {
//         primary: '#3b82f6',     // Matches your tech accent color
//         secondary: '#f8fafc',
//       },
//     });

//     setEmail('');
//   };

//   return (
//     <footer className="itshop-footer">
//       <div className="footer-container">
        
//         {/* Column 1: Brand & About */}
//         <div className="footer-col footer-about">
//           <h3 className="footer-logo">IT<span>Shop</span></h3>
//           <p className="footer-desc">
//             Your ultimate destination for premium tech, high-performance gadgets, and PC components. We deliver cutting-edge hardware straight to your doorstep.
//           </p>
//           <div className="footer-socials">
//             <a href="/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
//               <i className="fab fa-facebook-f"></i>
//             </a>
//             <a href="/" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
//               <i className="fab fa-twitter"></i>
//             </a>
//             <a href="/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
//               <i className="fab fa-instagram"></i>
//             </a>
//             <a href="/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
//               <i className="fab fa-linkedin-in"></i>
//             </a>
//           </div>
//         </div>

//         {/* Column 2: Quick Links / Categories */}
//         <div className="footer-col">
//           <h4 className="footer-title">Shop Categories</h4>
//           <ul className="footer-links">
//             <li><Link to="/">Laptops & PCs</Link></li>
//             <li><Link to="/">PC Components</Link></li>
//             <li><Link to="/">Gaming Gear</Link></li>
//             <li><Link to="/">Accessories</Link></li>
//           </ul>
//         </div>

//         {/* Column 3: Customer Support */}
//         <div className="footer-col">
//           <h4 className="footer-title">Customer Support</h4>
//           <ul className="footer-links">
//             <li><Link to="/">Contact Us</Link></li>
//             <li><Link to="/">Shipping & Returns</Link></li>
//             <li><Link to="/">Warranty Info</Link></li>
//             <li><Link to="/">FAQs & Help</Link></li>
//           </ul>
//         </div>

//         {/* Column 4: Newsletter Subscription */}
//         <div className="footer-col footer-newsletter">
//           <h4 className="footer-title">Stay Updated</h4>
//           <p>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
//           <form className="newsletter-form" onSubmit={handleSubscribe}>
//             <input 
//               type="email" 
//               placeholder="Enter your email" 
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required 
//               aria-label="Email Address"
//             />
//             <button type="submit">Subscribe</button>
//           </form>
//         </div>

//       </div>

//       {/* Footer Bottom Bar */}
//       <div className="footer-bottom">
//         <div className="footer-bottom-content">
//           <p>&copy; {new Date().getFullYear()} ITShop. All rights reserved.</p>
//           <div className="footer-bottom-links">
//             <Link to="/">Privacy Policy</Link>
//             <Link to="/">Terms of Service</Link>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
import footerLogo from "../assets/images/access_edge.png";
import { IconMail, IconMapPin, IconPhone } from "../data/icons";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-col">
            <div className="logo" style={{ marginBottom: 14 }}>
              <img src={footerLogo} alt="Access Edge Garage Door" className="footer-logo-img" />
              <div className="logo-text" style={{ marginLeft: 10 }}>
                <span className="logo-brand">ACCESS EDGE</span>
                <span className="logo-sub">GARAGE DOOR</span>
              </div>
            </div>
            <p className="footer-desc">
              Access Edge Garage Door is a trusted provider of garage door repair and installation
              services in Atlanta, GA, serving both residential and commercial customers.
            </p>
            <div className="footer-social">
              <a href="https://www.facebook.com/AccessEdgeGDT" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="https://www.instagram.com/accessedgegdt" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="https://www.yelp.com/biz/access-edge-garage-door-atlanta" target="_blank" rel="noopener noreferrer" aria-label="Yelp">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm3.265 13.195l-2.182 1.4c-.24.154-.563.085-.717-.155-.066-.103-.086-.226-.055-.34l.615-2.485c.048-.193.244-.31.437-.262.08.02.153.065.21.126l1.692 1.822c.166.18.155.459-.025.625-.097.09-.218.14-.344.145l.37-.876zm-4.795.06l-2.525 1.046c-.28.116-.6-.018-.716-.298-.05-.12-.05-.252 0-.372l1.038-2.462c.075-.178.28-.262.458-.187.078.033.145.087.193.155l1.538 2.062c.17.23.122.554-.108.724-.088.065-.19.104-.297.112l.42-.78zm-2.98-2.915l.213-1.468c.024-.164.175-.278.34-.254.072.01.138.046.188.1l1.17 1.225c.133.14.128.36-.012.493-.057.054-.13.087-.207.093l-2.716.19c-.176.012-.33-.12-.342-.297-.005-.075.014-.15.054-.212l1.312-.87zm7.042-1.418l-2.86-.86c-.3-.09-.47-.404-.38-.704.036-.12.11-.224.212-.298l2.264-1.655c.146-.107.356-.074.463.072.045.062.068.136.065.21l-.178 2.958c-.01.18-.164.318-.344.308-.08-.004-.156-.03-.222-.075l.98.044zM12.79 4.41l.045.122.554 2.22c.058.232-.083.468-.315.526-.1.025-.205.01-.293-.04l-1.855-1.19c-.16-.103-.207-.316-.104-.477.045-.07.114-.122.195-.148l2.058-.672c.084-.028.176-.02.254.022-.288-.17-.38-.363-.38-.363h-.16z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="footer-col">
            <h4>Our Services</h4>
            <ul>
              <li><a href="#">New Garage Door Installation</a></li>
              <li><a href="#">Garage Door Repairs</a></li>
              <li><a href="#">Spring Replacement</a></li>
              <li><a href="#">Opener Repair and Installation</a></li>
              <li><a href="#">Emergency Service</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul>
              <li>
                <span className="footer-contact-item">
                  <IconMail size={18} />
                  <span>accessedgellc@gmail.com</span>
                </span>
              </li>
              <li>
                <span className="footer-contact-item">
                  <IconMapPin size={18} />
                  <span>Atlanta, Metro-Atlanta</span>
                </span>
              </li>
              <li>
                <span className="footer-contact-item">
                  <IconPhone size={18} />
                  <span>
                    <strong>Call us now</strong><br />
                    4706664097
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          &copy; 2026 Accessedge Garage. All Rights Reserved. | Garage Door Repair & Installation in Atlanta.
        </div>
      </div>
    </footer>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Navbar = () => {
  // Redux से कार्ट का डेटा निकालें ताकि हम उसकी लंबाई (length) दिखा सकें
  const { cart } = useSelector((state) => state.app);

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <Link to="/" style={styles.linkBold}>OmniStore 🛍️</Link>
      </div>

      <ul style={styles.navLinks}>
        <li>
          <Link to="/" style={styles.link}>Home</Link>
        </li>
        <li style={styles.cartContainer}>
          <Link to="/cart" style={styles.link}>
            Cart 🛒
            {/* अगर कार्ट में आइटम हैं, तभी ये लाल गोला दिखेगा */}
            {cart.length > 0 && (
              <span style={styles.badge}>{cart.length}</span>
            )}
          </Link>
        </li>
      </ul>
    </nav>
  );
};

// --- Styles (CSS-in-JS) ---
const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: '15px 50px',
    backgroundColor: '#2c3e50',
    color: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  },
  logo: { fontSize: '24px' },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: '30px',
    alignItems: 'center'
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '18px',
    transition: '0.3s'
  },
  linkBold: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '24px'
  },
  cartContainer: { position: 'relative' },
  badge: {
    position: 'absolute',
    top: '-10px',
    right: '-15px',
    backgroundColor: '#e74c3c',
    color: 'white',
    borderRadius: '50%',
    padding: '2px 8px',
    fontSize: '12px',
    fontWeight: 'bold',
    border: '2px solid #2c3e50'
  }
};

export default Navbar;
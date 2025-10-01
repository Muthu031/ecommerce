
import { FaTwitter, FaFacebookF, FaTiktok, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#000000",
        color: "#ffffff",
        padding: "3rem 1.5rem",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "2rem",
        }}
      >
        {/* Responsive for medium screens */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "2rem",
          }}
        >
          {/* Company Info */}
          <div>
            <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1rem" }}>
              cyber
            </h2>
            <p style={{ marginBottom: "1.5rem" }}>
              We are a residential interior design firm located in Portland. Our boutique-studio offers more than
            </p>
            <div style={{ display: "flex", gap: "1rem" }}>
              <a href="#"><FaTwitter size={20} color="#ffffff" /></a>
              <a href="#"><FaFacebookF size={20} color="#ffffff" /></a>
              <a href="#"><FaTiktok size={20} color="#ffffff" /></a>
              <a href="#"><FaInstagram size={20} color="#ffffff" /></a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 style={{ fontSize: "1.125rem", fontWeight: "600", marginBottom: "1rem" }}>
              Services
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, rowGap: "0.5rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li>Bonus program</li>
              <li>Gift cards</li>
              <li>Credit and payment</li>
              <li>Service contracts</li>
              <li>Non-cash account</li>
              <li>Payment</li>
            </ul>
          </div>

          {/* Assistance */}
          <div>
            <h3 style={{ fontSize: "1.125rem", fontWeight: "600", marginBottom: "1rem" }}>
              Assistance to the buyer
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, rowGap: "0.5rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li>Find an order</li>
              <li>Terms of delivery</li>
              <li>Exchange and return of goods</li>
              <li>Guarantee</li>
              <li>Frequently asked questions</li>
              <li>Terms of use of the site</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import logoImg from "../assets/logo.png";

/**
 * Logo menggunakan gambar asli Daksa Patra Tech.
 * Logo sudah include teks "DAKSA PATRA TECH" di dalamnya,
 * jadi di Navbar & Footer kita hide teks duplikat.
 */
const Logo = ({ size = 40, full = false }) => (
  <img
    src={logoImg}
    alt="Daksa Patra Tech"
    style={{
      width: full ? "auto" : size,
      height: size,
      objectFit: "contain",
      display: "block",
      flexShrink: 0,
    }}
  />
);

export default Logo;

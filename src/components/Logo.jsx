import logoImg from "../assets/logo.png";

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

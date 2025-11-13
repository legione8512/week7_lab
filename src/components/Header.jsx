// src/components/Header.jsx
export default function Header() {
    return (
      <header
        style={{
          textAlign: "center",
          margin: "auto",
          width: "100%",
        }}
      >
        <img
          src= "/image.jpg"
          alt="Header image"
          style={{
            height: "200px",
            width: "100%",
            objectFit: "contain", 
            objectPosition: "center",
          }}
        />
      </header>
    );
  }
  
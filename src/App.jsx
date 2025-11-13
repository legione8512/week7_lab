import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import RegistrationForm from "./components/RegistrationForm";

export default function App() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Header img={{ src: "/image.jpg", alt: "Banner" }} />
        <RegistrationForm />
      </div>
    </div>
  );
}
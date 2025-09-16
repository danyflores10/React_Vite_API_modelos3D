import "./index.css";
import Header from "./components/Header";
import Home from "./pages/Home";

export default function App() {
  return (
    <>
      <Header />
      <Home />
      <footer className="footer container">
        <span>© {new Date().getFullYear()} SketchFinder</span>
        <span className="muted">Hecho con React + Vite</span>
      </footer>
    </>
  );
}

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import Desktop from "./os/Desktop";
import useHashRoute from "./hooks/useHashRoute";

// "?view=classic" shows the one-page layout; otherwise the AmulyaOS desktop.
const isClassic = () => new URLSearchParams(window.location.search).get("view") === "classic";

function ClassicSite() {
  const route = useHashRoute();
  const onHome = route.page === "home";

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar onHome={onHome} />
      <main id="main" tabIndex={-1}>
        {onHome ? <Home anchor={route.anchor} /> : <CaseStudy key={route.slug} slug={route.slug} />}
      </main>
      <Footer />
    </>
  );
}

function App() {
  return isClassic() ? <ClassicSite /> : <Desktop />;
}

export default App;

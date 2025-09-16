import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import News from "./pages/News";
import Footer from "./components/Footer";
import Community from "./pages/Community";
import Features from "./pages/Features";

import Business from "./pages/Business";
import Culture from "./pages/Culture";
import Lifesyle from "./pages/Lifestyle";
import Vista from "./pages/Vista";
import Watchlive from "./pages/Watchlive";
import ListenSection from "./pages/ListenSection";
import Pageinside from "./pages/Pageinside";
import { newsData } from "./data/newsData";
function App() {
  return (
    <>
      <Header />
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News />} />
        <Route path="/community" element={<Community />} />
        <Route path="/features" element={<Features />} />
        <Route path="/business" element={<Business />} />
        <Route path="/culture" element={<Culture />} />
        <Route path="/lifestyle" element={<Lifesyle />} />
        <Route path="/Vista" element={<Vista />} />
        <Route path="/watchlive" element={<Watchlive />} />
        <Route
          path="/listen"
          element={<ListenSection data={newsData.listen} />}
        />
      </Routes>
      <Pageinside articleKey="article1" />
      <Footer />
    </>
  );
}

export default App;

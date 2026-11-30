import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";
import { openSource, projects } from "./data";
import { Footer } from "./components/Footer";
import { SmoothScroll } from "./components/SmoothScroll";

function App() {
  return (
    
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Routes>
         <Route path="/" element={<HomePage />} />
         <Route path="/projects/:slug" element={<DetailPage items={projects} />} />
         <Route path="/open-source/:slug" element={<DetailPage items={openSource} />} />
      </Routes>
      <Footer />
    </MotionConfig>
  )
}

export default App

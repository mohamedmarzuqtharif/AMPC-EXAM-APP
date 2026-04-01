import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { MaterialsFolder } from "./pages/MaterialsFolder";
import { MaterialsHome } from "./pages/MaterialsHome";
import { Result } from "./pages/Result";
import { Review } from "./pages/Review";
import { TestHistory } from "./pages/TestHistory";
import { Test } from "./pages/Test";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/materials" element={<MaterialsHome />} />
        <Route path="/materials/:subject" element={<MaterialsFolder />} />
        <Route path="/history" element={<TestHistory />} />
        <Route path="/test" element={<Test />} />
        <Route path="/result" element={<Result />} />
        <Route path="/review" element={<Review />} />
      </Routes>
    </Layout>
  );
}

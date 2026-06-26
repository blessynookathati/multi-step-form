import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import FormPage from "../pages/FormPage";
import ConfirmationPage from "../pages/ConfirmationPage";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/form" element={<FormPage />} />

        <Route
          path="/confirmation"
          element={<ConfirmationPage />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
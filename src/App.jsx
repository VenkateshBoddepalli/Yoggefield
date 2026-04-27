import React from "react";
import {Routes, Route } from "react-router-dom";
import ScrollToTop from "./scrollToTop";
import Home from "./Components/Home/Home";
import Page1 from "./Components/Pages/Page1"
import Page2 from "./Components/Pages/Page2"
import Admin from "../src/Components/Admin/Admin";
import PrivateRoute from "../src/Components/Admin/PrivateRoute";
const App = () => {
  return (
    <>
     <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/page1" element={<Page1 />} />
        <Route path="/page2" element={<Page2 />} />

        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <Admin />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
};

export default App;

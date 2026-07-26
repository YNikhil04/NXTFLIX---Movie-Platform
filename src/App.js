import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Homepage from "./components/Homepage";
import WatchLater from "./components/WatchLater";
import NotFound from "./components/NotFound";
import MovieDetails from "./components/MovieDetails";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route exact path="/" element={<Homepage />} />
          <Route exact path="/movies/:id" element={<MovieDetails />} />

          <Route exact path="/watch-later" element={<WatchLater />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

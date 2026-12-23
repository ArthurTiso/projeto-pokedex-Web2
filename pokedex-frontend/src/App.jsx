import { Routes, Route } from "react-router-dom";
import GuestBanner from "./components/GuestBanner";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Collection from "./pages/Collection";
import CreatePokemon from "./pages/CreatePokemon";
import EditPokemon from "./pages/EditPokemon";
import Teams from "./pages/Teams";
import TeamsCreate from "./pages/TeamsCreate";
import TeamsEdit from "./pages/TeamsEdit";
import TeamDetails from "./pages/TeamDetails";
import Region from "./pages/Region";
import RegionCreate from "./pages/RegionCreate";
import RegionEdit from "./pages/RegionEdit";
import Maps from "./pages/Maps";

export default function App() {
  return (
    <>
      <Navbar />
      <GuestBanner />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/collection" element={<Collection />} />
            <Route path="/create" element={<CreatePokemon />} />
            <Route path="/edit/:id" element={<EditPokemon />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/teams/create" element={<TeamsCreate />} />
            <Route path="/teams/edit/:id" element={<TeamsEdit />} />
            <Route path="/teams/:id" element={<TeamDetails />} />
            <Route path="/regions" element={<Region />} />
            <Route path="/regions/create" element={<RegionCreate />} />
            <Route path="/regions/edit/:id" element={<RegionEdit />} />
            <Route path="/maps" element={<Maps />} />
          </Route>

          <Route path="*" element={<h1>Página não encontrada</h1>} />
        </Routes>
      </main>
    </>
  );
}

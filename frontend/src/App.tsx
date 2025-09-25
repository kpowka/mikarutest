import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import AdminLogin from "./pages/AdminLogin";
import AdminPanel from "./pages/AdminPanel";
import SchemaPage from "./pages/SchemaPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ToyEditor from "./components/ToyEditor";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="shadow p-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-semibold text-lavender">MIKARU</Link>
        <nav>
          <Link to="/learn" className="rounded bg-lavender px-3 py-1 text-white">Схема</Link>
        </nav>
      </header>
      <main className="p-4 max-w-6xl mx-auto">{children}</main>
      <footer className="p-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} MIKARU
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/learn" element={<Layout><Learn /></Layout>} />
      <Route path="/kpowk4" element={<Layout><AdminLogin /></Layout>} />
      <Route path="/schema/:toyCode" element={<ToyEditor />} />
      <Route path="/adminpanel" element={
        <ProtectedRoute>
          <Layout><AdminPanel /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/schema/:code" element={
        <ProtectedRoute>
          <Layout><SchemaPage /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/editor/:code" element={
        <ProtectedRoute>
          <Layout><ToyEditor /></Layout>
        </ProtectedRoute>
      } />
    </Routes>
  );
}

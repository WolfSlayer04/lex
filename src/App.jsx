import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PrivateRoute, ClienteRoute, AbogadoRoute } from './components/ProtectedRoutes';

// ── Páginas públicas ────────────────────────────────────────────────────────
import Home from './pages/Home';
import SearchLawyers from './pages/SearchLawyers';
import Login from './pages/Login';
import Register from './pages/Register';
import PracticeAreas from './pages/PracticeAreas';
import ForLawyers from './pages/ForLawyers';
import LawyerProfile from './pages/LawyerProfile';

// ── Páginas del CLIENTE ─────────────────────────────────────────────────────
import ClienteDashboard from './pages/ClienteDashboard';
import ClientePerfil from './pages/ClientePerfil';
import MisSolicitudes from './pages/MisSolicitudes';
import NuevaSolicitud from './pages/NuevaSolicitud';
import EditarSolicitud from './pages/EditarSolicitud';
import MensajesCliente from './pages/MensajesCliente';
import DocumentosCliente from './pages/DocumentosCliente';

// ── Páginas del ABOGADO ─────────────────────────────────────────────────────
import AbogadoDashboard from './pages/AbogadoDashboard';
import AbogadoPerfil from './pages/AbogadoPerfil';
import SolicitudesRecibidasAbogado from './pages/OportunidadesAbogado';
import MisCasosAbogado from './pages/MisCasosAbogado';
import MensajesAbogado from './pages/MensajesAbogado';

// ── Layout ──────────────────────────────────────────────────────────────────
import Header from './components/Header';
import Footer from './components/Footer';

function PublicLayout({ children }) {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 selection:bg-primary selection:text-white">
      <Header />
      <div className="flex flex-1 grow flex-col w-full">
        {children}
      </div>
      <Footer />
    </div>
  );
}

// ─── Rutas ──────────────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      {/* ── Públicas (con Header + Footer) ── */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/areas-de-practica" element={<PublicLayout><PracticeAreas /></PublicLayout>} />
      <Route path="/para-abogados" element={<PublicLayout><ForLawyers /></PublicLayout>} />
      <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
      <Route path="/registro" element={<PublicLayout><Register /></PublicLayout>} />

      {/* Perfil de abogado (requiere login) */}
      <Route path="/perfil/:id" element={<PrivateRoute><PublicLayout><LawyerProfile /></PublicLayout></PrivateRoute>} />

      {/* Buscar abogados (solo clientes) */}
      <Route path="/buscar" element={<ClienteRoute><PublicLayout><SearchLawyers /></PublicLayout></ClienteRoute>} />

      {/* ═══════════════════════════════════════
          CLIENTE — Rutas protegidas
          ═══════════════════════════════════════ */}

      {/* Panel principal */}
      <Route path="/cliente/dashboard" element={<ClienteRoute><ClienteDashboard /></ClienteRoute>} />

      {/* Perfil */}
      <Route path="/cliente/perfil" element={<ClienteRoute><ClientePerfil /></ClienteRoute>} />

      {/* Solicitudes */}
      <Route path="/cliente/solicitudes" element={<ClienteRoute><MisSolicitudes /></ClienteRoute>} />
      <Route path="/solicitud/nueva" element={<ClienteRoute><NuevaSolicitud /></ClienteRoute>} />
      <Route path="/cliente/solicitudes/:id/editar" element={<ClienteRoute><EditarSolicitud /></ClienteRoute>} />

      {/* Mensajes */}
      <Route path="/cliente/mensajes" element={<ClienteRoute><MensajesCliente /></ClienteRoute>} />

      {/* Documentos */}
      <Route path="/cliente/documentos" element={<ClienteRoute><DocumentosCliente /></ClienteRoute>} />

      {/* Wildcard → dashboard cliente */}
      <Route path="/cliente/*" element={<ClienteRoute><ClienteDashboard /></ClienteRoute>} />

      {/* ═══════════════════════════════════════
          ABOGADO — Rutas protegidas
          ═══════════════════════════════════════ */}

      {/* Panel principal */}
      <Route path="/abogado/dashboard" element={<AbogadoRoute><AbogadoDashboard /></AbogadoRoute>} />

      {/* Perfil */}
      <Route path="/abogado/perfil" element={<AbogadoRoute><AbogadoPerfil /></AbogadoRoute>} />

      {/* Solicitudes recibidas de clientes (1-a-1) */}
      <Route path="/abogado/solicitudes" element={<AbogadoRoute><SolicitudesRecibidasAbogado /></AbogadoRoute>} />

      {/* Mis Casos */}
      <Route path="/abogado/casos" element={<AbogadoRoute><MisCasosAbogado /></AbogadoRoute>} />

      {/* Mensajes con clientes */}
      <Route path="/abogado/mensajes" element={<AbogadoRoute><MensajesAbogado /></AbogadoRoute>} />

      {/* Wildcard → dashboard abogado */}
      <Route path="/abogado/*" element={<AbogadoRoute><AbogadoDashboard /></AbogadoRoute>} />

      {/* 404 → home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

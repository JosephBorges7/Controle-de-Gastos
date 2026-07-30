import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Pessoas from './pages/Pessoas';
import Transacoes from './pages/Transacoes';
import { LayoutDashboard, Users, Receipt } from 'lucide-react';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        {/* Top Navigation */}
        <header className="app-header">
          <h2 className="text-gradient app-header-logo">
            Controle de Gastos
          </h2>
          <nav className="app-header-nav">
            <Link to="/" className="nav-link">
              <LayoutDashboard size={20} /> Totais
            </Link>
            <Link to="/pessoas" className="nav-link">
              <Users size={20} /> Pessoas
            </Link>
            <Link to="/transacoes" className="nav-link">
              <Receipt size={20} /> Transações
            </Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="app-main">
          <div className="app-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/pessoas" element={<Pessoas />} />
              <Route path="/transacoes" element={<Transacoes />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;

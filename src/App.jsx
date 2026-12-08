import { Route, Routes } from 'react-router-dom';
import BarreLatérale from './components/BarreLaterale';
import ListeLocaux from './pages/ListeLocaux';
import ListePostes from './pages/ListePostes';
import ListeIncidents from './pages/ListeIncidents';
import CreerIncident from './pages/CreerIncident';
import DetailIncident from './pages/DetailIncident';
import BarreNavifation from './components/BarreNavigation';

export default function App() {
  return (
    
    <div className="application">
      <BarreLatérale />
      <main className="contenu-principal">
        <Routes>
          <Route path="/" element={<ListeLocaux />} />
          <Route path="/locaux/:localId/postes" element={<ListePostes />} />
          <Route path="/incidents" element={<ListeIncidents />} />
          <Route path="/incidents/nouveau" element={<CreerIncident />} />
          <Route path="/incidents/:id" element={<DetailIncident />} />
        </Routes>
      </main>
    </div>
  );
}

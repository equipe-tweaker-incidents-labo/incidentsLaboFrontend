import { Route, Routes } from 'react-router-dom';
import BarreLatérale from './components/BarreLaterale';
import ListeLocaux from './pages/ListeLocaux';
import DetailLocal from './pages/DetailLocal';
import ListePostes from './pages/ListePostes';
import ListeIncidents from './pages/ListeIncidents';
import CreerIncident from './pages/CreerIncident';
import DetailIncident from './pages/DetailIncident';
import TableauDeBord from './pages/TableauDeBord';
import PageIntrouvable from './pages/PageIntrouvable';

export default function App() {
  return (
    
    <div className="application">
      <BarreLatérale />
      <main className="contenu-principal">
        <Routes>
          <Route path="/" element={<TableauDeBord />} />
          <Route path="/locaux/:localId" element={<DetailLocal />} />
          <Route path="/locaux/:localId/postes" element={<ListePostes />} />
          <Route path="/incidents" element={<ListeIncidents />} />
          <Route path="/incidents/nouveau" element={<CreerIncident />} />
          <Route path="/incidents/:id" element={<DetailIncident />} />
          <Route path="/locaux" element={<ListeLocaux />} />
          <Route path="*" element={<PageIntrouvable />} />
        </Routes>
      </main>
    </div>
  );
}

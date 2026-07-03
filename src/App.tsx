import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import DCHub from './pages/DC/DCHub';
import ACHub from './pages/AC/ACHub';
import OhmsLawPage from './pages/DC/OhmsLawPage';
import SeriesParallelPage from './pages/DC/SeriesParallelPage';
import VoltageDividerPage from './pages/DC/VoltageDividerPage';
import CurrentDividerPage from './pages/DC/CurrentDividerPage';
import NodalPage from './pages/DC/NodalPage';
import TheveninPage from './pages/DC/TheveninPage';
import ImpedancePage from './pages/AC/ImpedancePage';
import SeriesACPage from './pages/AC/SeriesACPage';
import ParallelACPage from './pages/AC/ParallelACPage';
import PhasorPage from './pages/AC/PhasorPage';
import ACPowerPage from './pages/AC/ACPowerPage';
import ResonancePage from './pages/AC/ResonancePage';
import CircuitLab from './pages/CircuitLab';
import Reference from './pages/Reference';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dc" element={<DCHub />}>
            <Route path="ohms-law" element={<OhmsLawPage />} />
            <Route path="series-parallel" element={<SeriesParallelPage />} />
            <Route path="voltage-divider" element={<VoltageDividerPage />} />
            <Route path="current-divider" element={<CurrentDividerPage />} />
            <Route path="nodal" element={<NodalPage />} />
            <Route path="thevenin" element={<TheveninPage />} />
          </Route>
          <Route path="ac" element={<ACHub />}>
            <Route path="impedance" element={<ImpedancePage />} />
            <Route path="series" element={<SeriesACPage />} />
            <Route path="parallel" element={<ParallelACPage />} />
            <Route path="phasor" element={<PhasorPage />} />
            <Route path="power" element={<ACPowerPage />} />
            <Route path="resonance" element={<ResonancePage />} />
          </Route>
          <Route path="circuit-lab" element={<CircuitLab />} />
          <Route path="reference" element={<Reference />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

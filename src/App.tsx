import { StudyHome } from './components/StudyHome';
import { useScrollExperience } from './useScrollExperience';

export default function App() {
  useScrollExperience();
  return <><a className="skip-link" href="#dream">Skip to the philosophy</a><div className="reading-progress" aria-hidden="true" /><StudyHome /></>;
}

import TopBar from './components/TopBar.jsx';
import Prologue from './sections/Prologue.jsx';
import Education from './sections/Education.jsx';
import ProjectIndex from './sections/ProjectIndex.jsx';
import Experience from './sections/Experience.jsx';
import Toolbox from './sections/Toolbox.jsx';
import Epilogue from './sections/Epilogue.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#next">Skip to contact details</a>
      <TopBar />
      <main>
        <Prologue />
        <Education />
        <ProjectIndex />
        <Experience />
        <Toolbox />
        <Epilogue />
      </main>
    </>
  );
}

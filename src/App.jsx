import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './features/landing-page/LandingPage';

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-white selection:bg-lime-400 selection:text-black">
      <Navbar />
      <main>
        <LandingPage />
      </main>
      <Footer />
    </div>
  );
}

export default App;

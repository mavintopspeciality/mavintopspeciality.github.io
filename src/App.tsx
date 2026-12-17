import { Helmet, HelmetProvider } from 'react-helmet-async';
import Footer from './Components/Footer/Footer';
import Header from './Components/Header/Header';
import Main from './Components/Main/Main';

function App() {
  return (
    <HelmetProvider>
      <div className="text-[#1d4d85] app min-h-screen bg-[#f7faff]">
        <Helmet>
          <title>Mavintop Hospital Davanagere | Mother, Child &amp; Infertility Care</title>
          <meta name="description" content="Mavintop Hospital in Davanagere provides maternity, gynecology, infertility, IVF, neonatal, pediatric, emergency, and intensive care. Book an appointment or call 08192-222266." />
          <meta name="robots" content="index, follow" />
        </Helmet>
        <Header />
        <Main />
        <Footer />
      </div>
    </HelmetProvider>
  );
}

export default App;

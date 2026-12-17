import Home from '@/Components/Main/Home/Home';
import Services from './Services/Services';
import Doctors from './Doctors/Doctors';
import Contact from './Contact/Contact';
import ContactButtons from './ContactButtons';

const Main = () => {
  return (
    <main className="m-auto max-w-[1320px] px-4 sm:px-6 md:px-10 lg:px-12">
      <Home />
      <Services />
      <Doctors />
      <Contact />
      <ContactButtons />
    </main>
  );
};

export default Main;

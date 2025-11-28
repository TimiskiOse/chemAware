import Dashboard from "../component/Dashboard";
import Footer from "../component/Footer";



export default function Home({user, onLogout}) {
  return (
    <>
      <Dashboard user={user} onLogout={onLogout}/>
      <Footer />
    </>
  );
}

import Header from "./layout/Header";
import PageContent from "./layout/PageContent";
import Footer from "./layout/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// App fonksiyonunun return ettiği ana kapsayıcının içine (örneğin Footer'ın altına):
<ToastContainer position="top-right" autoClose={5000} />

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white">
      <Header />
      <PageContent />
      <Footer />
    </div>
  );
}
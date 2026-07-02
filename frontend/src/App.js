import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { Toaster } from 'react-hot-toast';
import useuserRoutes from './components/routes/userRoutes';
import useadminRoutes from './components/routes/adminRoutes';
import NotFound from './components/layout/NotFound';
import { useGetMeQuery } from './redux/API/userApi'; 
import Loader from './components/layout/Loader';     
import ScrollToTop from './components/layout/ScrollToTop';

function App() {
  const { isLoading } = useGetMeQuery();

  const userRoutes = useuserRoutes();
  const adminRoutes = useadminRoutes();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <Router>
      {/* 1. Place ScrollToTop here so it can listen to router navigation events */}
      <ScrollToTop /> 

      <div className="App">
        <Toaster position='top-center'/>
        <Header />
        <div className="container">
          {/* 2. Keep ONLY <Route> entries inside <Routes> */}
          <Routes>
            {userRoutes}
            {adminRoutes}
            <Route path="*" element={<NotFound/>}/>
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
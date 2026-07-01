import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { Toaster } from 'react-hot-toast';
import useuserRoutes from './components/routes/userRoutes';
import useadminRoutes from './components/routes/adminRoutes';
import NotFound from './components/layout/NotFound';
import { useGetMeQuery } from './redux/API/userApi'; // Ensure this path matches your RTK Query api file
import Loader from './components/layout/Loader';     // Ensure this path matches your Loader component

function App() {
  // 1. Run the session check globally once at the root layout layer
  const { isLoading } = useGetMeQuery();

  const userRoutes = useuserRoutes();
  const adminRoutes = useadminRoutes();

  // 2. Block rendering of the layout routes until the initial session check finishes
  if (isLoading) {
    return <Loader />;
  }

  return (
    <Router>
      <div className="App">
        <Toaster position='top-center'/>
        <Header />
        <div className="container">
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
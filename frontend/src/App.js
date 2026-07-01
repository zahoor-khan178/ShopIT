
import './App.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import {Toaster} from 'react-hot-toast'
import useuserRoutes from './components/routes/userRoutes';
import useadminRoutes from './components/routes/adminRoutes';
import NotFound from './components/layout/NotFound';





function App() {

  const userRoutes= useuserRoutes();
  const adminRoutes=useadminRoutes();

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

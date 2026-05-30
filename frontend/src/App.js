
import './App.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./components/layout/Home";
import {Toaster} from 'react-hot-toast'
import ProductDetails from './components/product/ProductDetails';
import Login from './components/Auth/Login'
import Register from './components/Auth/Register';
import Profile from './components/user/Profile';
import UpdateProfile from './components/user/UpdateProfile';
import UploadAvatar from './components/user/UploadAvatar';
import UpdatePassword from './components/user/UpdatePassword';
import ForgotPassword from './components/user/ForgotPassword';
import ResetPassword from './components/Auth/ResetPassword';
import Cart from './components/cart/Cart';



function App() {
  return (
    <Router>
    <div className="App">
      <Toaster position='top-center'/>
      <Header />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/product/:id" element={<ProductDetails/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/me/profile" element={<Profile/>}/>
          <Route path="/me/Update_Profile" element={<UpdateProfile/>}/>
          <Route path="/me/upload_avatar" element={<UploadAvatar/>}/>
          <Route path="/me/update_password" element={<UpdatePassword/>}/>
          <Route path="/password/forgot" element={<ForgotPassword/>}/>
          <Route path="/password/reset/:token" element={<ResetPassword/>}/>
          <Route path="/cart" element={<Cart/>}/>
        </Routes>
        </div>
      <Footer />
    </div>
    </Router>
  );
}

export default App;

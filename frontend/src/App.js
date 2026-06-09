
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
import Shipping from './components/cart/Shipping';
import ConfirmOrder from './components/cart/ConfirmOrder';
import ProtectedRoute from './components/protectedroutes/ProtectRoute';
import PaymentMethod from './components/cart/PaymentMethod';
import MyOrders from './components/order/MyOrders';
import OrderDetails from './components/order/OrderDetails';
import Invoice from './components/invoice/Invoice';



function App() {
  return (
    <Router>
    <div className="App">
      <Toaster position='top-center'/>
      <Header />
      <div className="container">
        <Routes>
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>}/>
          <Route path="/product/:id" element={<ProtectedRoute><ProductDetails/></ProtectedRoute>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/me/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>}/>
          <Route path="/me/Update_Profile" element={<ProtectedRoute><UpdateProfile/></ProtectedRoute>}/>
          <Route path="/me/upload_avatar" element={<ProtectedRoute><UploadAvatar/></ProtectedRoute>}/>
          <Route path="/me/update_password" element={<ProtectedRoute><UpdatePassword/></ProtectedRoute>}/>
          <Route path="/password/forgot" element={<ForgotPassword/>}/>
          <Route path="/password/reset/:token" element={<ResetPassword/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/shipping" element={<ProtectedRoute><Shipping/></ProtectedRoute>}/>
          <Route path="/confirm_order" element={<ProtectedRoute><ConfirmOrder/></ProtectedRoute>}/>
          <Route path="/payment_method" element={<ProtectedRoute><PaymentMethod/></ProtectedRoute>}/>
          <Route path="/me/order" element={<ProtectedRoute><MyOrders/></ProtectedRoute>}/>
          <Route path="/me/order/:id" element={<ProtectedRoute><OrderDetails/></ProtectedRoute>}/>
          <Route path="/invoice/order/:id" element={<ProtectedRoute><Invoice/></ProtectedRoute>}/>
        </Routes>
        </div>
      <Footer />
    </div>
    </Router>
  );
}

export default App;

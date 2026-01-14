
import ReactDOM from 'react-dom/client';
import './index.css';
import HomePage from './landing_page/home/Homepage';
import AboutPage from './landing_page/about /AboutPage';
import Signup from './landing_page/signup /Signup';
import { BrowserRouter , Routes , Route } from 'react-router-dom';
import PricingPage from './landing_page/pricing /PricingPage';
import SupportPage from './landing_page/support /SupportPage';
import Navbar from './landing_page/Navbar';
import Footer from './landing_page/Footer';
import PageNotFound from './PageNotFound';
import ProductPage from './landing_page/products/ProductPage';
import Login from './landing_page/login/Login';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
   <Navbar/>
   <Routes>
      <Route path="/" element={<HomePage/>} />
      <Route path="/about" element={<AboutPage/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/products" element={<ProductPage/>}/>
      <Route path="/pricing" element={<PricingPage/>}/>
      <Route path="/support" element={<SupportPage/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="*" element={<PageNotFound/>}/>
    </Routes>
    <Footer/>
  </BrowserRouter>
);


import { Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import Nav from "./component/Nav";
import Footer from "./component/Footer";
import Home from "./component/Home";
import Category from "./component/Category";
import ProductDetail from "./component/ProductDetail";
import Cart from "./component/Cart";
import Login from "./component/Login";
import Signup from "./component/Signup";
import SearchResults from "./component/SearchResults";
import Checkout from "./component/Checkout";
import TopOffer from "./unused/TopOffer";
import New from "./unused/New";
import Gift_shop from "./unused/Gift_shop";
import Get_insp from "./unused/Get_insp";
import Shop from "./unused/Shop";
import Men_coll from "./unused/Men_coll";

function App() {
  return (
    <div>
      <Header />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/signup" element={<Signup />} /> 
        <Route path="/login" element={<Login />} /> 
        <Route path="/TopOffer" element={<TopOffer/>} /> 
        <Route path="/New" element={<New/>} /> 
        <Route path="/Gift_shop" element={<Gift_shop/>} /> 
        <Route path="/Get_insp" element={<Get_insp/>} /> 
        <Route path="/Shop" element={<Shop/>} /> 
        <Route path="/Men_coll" element={<Men_coll/>} />  
        <Route path="/search" element={<SearchResults />} /> 
        <Route path="/checkout" element={<Checkout />} /> 
        <Route path="/:category" element={<Category/>} /> 
        <Route path="/:category/:id" element={<ProductDetail/>} />
        <Route path='/cart' element={<Cart/>} /> 
      </Routes>
      <Footer />  
    </div>
  );
}

export default App;

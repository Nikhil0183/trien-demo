import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Orders from "./components/Orders";
import CommunityFeed from "./components/CommunityFeed";
import CreatePost from "./components/CreatePost";

import HomeFeed from "./components/HomeFeed";
import ChatList from "./components/ChatList";
import ChatConversation from "./components/ChatConversation";
import Notifications from "./components/Notifications";
import CommunityList from "./components/CommunityList";
import ShopList from "./components/ShopList";
import ShopDetails from "./components/ShopDetails";
import Cart from "./components/Cart";
import Search from "./components/Search";
import Profile from "./components/Profile";
import BottomTabBar from "./components/BottomTabBar";

/* ---------- Layout Wrapper ---------- */
function Layout() {
  const location = useLocation();
  const hideBottomBar = location.pathname.startsWith("/chats/");

  return (
    <div className="min-h-screen bg-black text-white pb-16">
      <Routes>
        <Route path="/" element={<HomeFeed />} />
        <Route path="/search" element={<Search />} />

        <Route path="/chats" element={<ChatList />} />
        <Route path="/chats/:name" element={<ChatConversation />} />

        <Route path="/notifications" element={<Notifications />} />
        <Route path="/community" element={<CommunityList />} />

        <Route path="/shop" element={<ShopList />} />
        <Route path="/shop/:id" element={<ShopDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        
        <Route path="/community/:id" element={<CommunityFeed />} />

        <Route path="/profile" element={<Profile />} />
        <Route path="/create-post" element={<CreatePost />} />

      </Routes>

      {!hideBottomBar && <BottomTabBar />}
    </div>
  );
}

/* ---------- App Root ---------- */
export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </CartProvider>
  );
}

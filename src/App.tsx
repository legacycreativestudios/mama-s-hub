import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Login from "./pages/Login.tsx";
import OnboardingGatekeeper from "./pages/auth/OnboardingGatekeeper.tsx";
import MemberFlow from "./pages/auth/MemberFlow.tsx";
import MentorFlow from "./pages/auth/MentorFlow.tsx";
import MerchantFlow from "./pages/auth/MerchantFlow.tsx";
import SponsorFlow from "./pages/auth/SponsorFlow.tsx";
import Dashboard from "./pages/member/Dashboard.tsx";
import Learn from "./pages/member/Learn.tsx";
import CourseDetail from "./pages/member/CourseDetail.tsx";
import Lesson from "./pages/member/Lesson.tsx";
import Community from "./pages/member/Community.tsx";
import PostDetail from "./pages/member/PostDetail.tsx";
import UserProfile from "./pages/member/UserProfile.tsx";
import Shop from "./pages/member/Shop.tsx";
import ProductDetail from "./pages/member/ProductDetail.tsx";
import Checkout from "./pages/member/Checkout.tsx";
import OrderSuccess from "./pages/member/OrderSuccess.tsx";
import Messaging from "./pages/member/Messaging.tsx";
import NotFound from "./pages/NotFound.tsx";

import { CartProvider } from "@/context/CartContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<OnboardingGatekeeper />} />
          <Route path="/register/member" element={<MemberFlow />} />
          <Route path="/register/mentor" element={<MentorFlow />} />
          <Route path="/register/merchant" element={<MerchantFlow />} />
          <Route path="/register/sponsor" element={<SponsorFlow />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/learn/:id" element={<CourseDetail />} />
          <Route path="/learn/:courseId/lesson/:lessonId" element={<Lesson />} />
          <Route path="/community" element={<Community />} />
          <Route path="/post/:postId" element={<PostDetail />} />
          <Route path="/profile/:id" element={<UserProfile />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<ProductDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/messages" element={<Messaging />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    </CartProvider>
  </QueryClientProvider>
);

export default App;

import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./contexts/AuthContext";

import Splash from "@/pages/splash";
import Welcome from "@/pages/welcome";
import Login from "@/pages/login";
import OTP from "@/pages/otp";
import AccountType from "@/pages/account-type";
import Home from "@/pages/home";
import Categories from "@/pages/categories";
import Category from "@/pages/category";
import Search from "@/pages/search";
import Filters from "@/pages/filters";
import Nearby from "@/pages/nearby";
import Provider from "@/pages/provider";
import Gallery from "@/pages/gallery";
import Reviews from "@/pages/reviews";
import Calendar from "@/pages/calendar";
import Booking from "@/pages/booking";
import BookingConfirmation from "@/pages/booking-confirmation";
import Payment from "@/pages/payment";
import PaymentSuccess from "@/pages/payment-success";
import PaymentCancel from "@/pages/payment-cancel";
import Chats from "@/pages/chats";
import Chat from "@/pages/chat";
import Notifications from "@/pages/notifications";
import JoinProvider from "@/pages/join-provider";
import ProviderRegister from "@/pages/provider-register";
import ProviderRegisterSuccess from "@/pages/provider-register-success";
import ProviderSubscription from "@/pages/provider-subscription";
import ProviderDashboard from "@/pages/provider-dashboard";
import ProviderBookings from "@/pages/provider-bookings";
import ProviderReviews from "@/pages/provider-reviews";
import ProviderServices from "@/pages/provider-services";
import ProviderProfile from "@/pages/provider-profile";
import ProviderEarnings from "@/pages/provider-earnings";
import ProviderSchedule from "@/pages/provider-schedule";
import ProviderChats from "@/pages/provider-chats";
import ProviderChat from "@/pages/provider-chat";
import Account from "@/pages/account";
import EditProfile from "@/pages/edit-profile";
import Settings from "@/pages/settings";
import Legal from "@/pages/legal";
import NotFound from "@/pages/not-found";

import AdminLogin from "@/pages/admin/admin-login";
import AdminDashboard from "@/pages/admin/admin-dashboard";
import AdminUsers from "@/pages/admin/admin-users";
import AdminProviders from "@/pages/admin/admin-providers";
import AdminBookings from "@/pages/admin/admin-bookings";
import AdminCategories from "@/pages/admin/admin-categories";
import AdminReports from "@/pages/admin/admin-reports";
import AdminPayments from "@/pages/admin/admin-payments";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Splash} />
      <Route path="/welcome" component={Welcome} />
      <Route path="/login" component={Login} />
      <Route path="/otp" component={OTP} />
      <Route path="/account-type" component={AccountType} />
      <Route path="/home" component={Home} />
      <Route path="/categories" component={Categories} />
      <Route path="/category/:id" component={Category} />
      <Route path="/search" component={Search} />
      <Route path="/filters" component={Filters} />
      <Route path="/nearby" component={Nearby} />
      <Route path="/provider/:id" component={Provider} />
      <Route path="/gallery/:id" component={Gallery} />
      <Route path="/reviews/:id" component={Reviews} />
      <Route path="/calendar/:id" component={Calendar} />
      <Route path="/booking/:id" component={Booking} />
      <Route path="/booking-confirmation" component={BookingConfirmation} />
      <Route path="/payment" component={Payment} />
      <Route path="/payment/success" component={PaymentSuccess} />
      <Route path="/payment/cancel" component={PaymentCancel} />
      <Route path="/payment-success" component={PaymentSuccess} />
      <Route path="/chats" component={Chats} />
      <Route path="/chat/:id" component={Chat} />
      <Route path="/notifications" component={Notifications} />
      <Route path="/join-provider" component={JoinProvider} />
      <Route path="/provider-register" component={ProviderRegister} />
      <Route path="/provider-register-success" component={ProviderRegisterSuccess} />
      <Route path="/provider-subscription" component={ProviderSubscription} />
      <Route path="/provider-dashboard" component={ProviderDashboard} />
      <Route path="/provider-bookings" component={ProviderBookings} />
      <Route path="/provider-reviews" component={ProviderReviews} />
      <Route path="/provider-services" component={ProviderServices} />
      <Route path="/provider-profile" component={ProviderProfile} />
      <Route path="/provider-earnings" component={ProviderEarnings} />
      <Route path="/provider-schedule" component={ProviderSchedule} />
      <Route path="/provider-chats" component={ProviderChats} />
      <Route path="/provider-chat/:id" component={ProviderChat} />
      <Route path="/account" component={Account} />
      <Route path="/edit-profile" component={EditProfile} />
      <Route path="/settings" component={Settings} />
      <Route path="/legal" component={Legal} />
      
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/users" component={AdminUsers} />
      <Route path="/admin/providers" component={AdminProviders} />
      <Route path="/admin/bookings" component={AdminBookings} />
      <Route path="/admin/categories" component={AdminCategories} />
      <Route path="/admin/reports" component={AdminReports} />
      <Route path="/admin/payments" component={AdminPayments} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;

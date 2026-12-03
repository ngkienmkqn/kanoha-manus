import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CartProvider } from "./contexts/CartContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Policy from "./pages/Policy";
import Member from "./pages/Member";
import Layout from "./components/Layout";
import Products from "./pages/Products";
import Services from "./pages/Services";
import FreightForwarding from "./pages/FreightForwarding";
import EntrustedImport from "./pages/EntrustedImport";
import ProductDetail from "./pages/ProductDetail";
import Cybersecurity from "./pages/Cybersecurity";


function Router() {
  return (
    <Layout>
      <Switch>
        <Route path={"/"} component={Home} />
        <Route path={"/about"} component={About} />
        <Route path={"/contact"} component={Contact} />
        <Route path={"/policy"} component={Policy} />
        <Route path={"/member"} component={Member} />
        <Route path={"/products"} component={Products} />
        <Route path={"/services"} component={Services} />
        <Route path={"/services/freight-forwarding"} component={FreightForwarding} />
        <Route path={"/services/entrusted-import"} component={EntrustedImport} />
        <Route path={"/product/:id"} component={ProductDetail} />
        <Route path={"/cybersecurity"} component={Cybersecurity} />
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      // switchable
      >
        <CartProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </CartProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

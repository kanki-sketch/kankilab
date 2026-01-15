import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Spaces from "./pages/Spaces";
import SpaceDetail from "./pages/SpaceDetail";
import Workshops from "./pages/Workshops";
import WorkshopDetail from "./pages/WorkshopDetail";
import Gallery from "./pages/Gallery";
import ArtworkDetail from "./pages/ArtworkDetail";
import VRTour from "./pages/VRTour";
import Exhibitions from "./pages/Exhibitions";
import Events from "./pages/Events";
import Contact from "./pages/Contact";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/spaces" component={Spaces} />
      <Route path="/spaces/:id" component={SpaceDetail} />
      <Route path="/workshops" component={Workshops} />
      <Route path="/workshops/:slug" component={WorkshopDetail} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/gallery/:id" component={ArtworkDetail} />
      <Route path="/vr-tour" component={VRTour} />
      <Route path="/exhibitions" component={Exhibitions} />
      <Route path="/events" component={Events} />
      <Route path="/contact" component={Contact} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

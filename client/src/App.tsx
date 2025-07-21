import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Lessons from "@/pages/lessons";
import Vocabulary from "@/pages/vocabulary";
import Speaking from "@/pages/speaking";
import Listening from "@/pages/listening";
import Writing from "@/pages/writing";
import LiveSessions from "@/pages/live-sessions";
import Community from "@/pages/community";
import Certificates from "@/pages/certificates";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";

function Router() {
  return (
    <>
      <Header />
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 overflow-hidden">
          <div className="h-full overflow-y-auto custom-scrollbar">
            <Switch>
              <Route path="/" component={Dashboard} />
              <Route path="/dashboard" component={Dashboard} />
              <Route path="/lessons" component={Lessons} />
              <Route path="/vocabulary" component={Vocabulary} />
              <Route path="/speaking" component={Speaking} />
              <Route path="/listening" component={Listening} />
              <Route path="/writing" component={Writing} />
              <Route path="/live-sessions" component={LiveSessions} />
              <Route path="/community" component={Community} />
              <Route path="/certificates" component={Certificates} />
              <Route component={NotFound} />
            </Switch>
          </div>
        </main>
      </div>
      <MobileNav />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, 
  Leaf, 
  Box, 
  Brain, 
  Bell, 
  Menu, 
  X,
  Sun,
  Moon
} from "lucide-react";
import { Dashboard } from "./components/Dashboard";
import { PlantStethoscope } from "./components/PlantStethoscope";
import { DigitalTwin } from "./components/DigitalTwin";
import { AIAnalysis } from "./components/AIAnalysis";
import { AlertsPanel } from "./components/AlertsPanel";

export type ViewType = "dashboard" | "stethoscope" | "twin" | "ai" | "alerts";

function App() {
  const [currentView, setCurrentView] = useState<ViewType>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const navItems = [
    { id: "dashboard" as ViewType, label: "Dashboard", icon: Leaf },
    { id: "stethoscope" as ViewType, label: "Plant Stethoscope", icon: Activity },
    { id: "twin" as ViewType, label: "Digital Twin", icon: Box },
    { id: "ai" as ViewType, label: "AI Analysis", icon: Brain },
    { id: "alerts" as ViewType, label: "Alerts", icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 z-50">
        <div className="flex items-center justify-between h-full px-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5 text-slate-400" /> : <Menu className="w-5 h-5 text-slate-400" />}
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">Bio Pulse Acoustic AI</h1>
                <p className="text-xs text-slate-400">Digital Twin Platform</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-xl">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-sm text-slate-300">System Online</span>
            </div>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-400" />}
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
              F
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 top-16 bottom-0 w-64 bg-slate-900/50 backdrop-blur-xl border-r border-slate-800 z-40"
          >
            <nav className="p-4 space-y-2">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  whileHover={{ x: 4 }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    currentView === item.id
                      ? "bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-white border border-emerald-500/30"
                      : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              ))}
            </nav>

            <div className="absolute bottom-4 left-4 right-4">
              <div className="p-4 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 rounded-xl border border-emerald-500/20">
                <h4 className="text-sm font-semibold text-white mb-2">Quick Stats</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Active Sensors</span>
                    <span className="text-emerald-400">12/12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">AI Models</span>
                    <span className="text-cyan-400">3 Active</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Alerts Today</span>
                    <span className="text-amber-400">2 New</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className={`pt-16 min-h-screen transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-0"}`}>
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {currentView === "dashboard" && <Dashboard />}
              {currentView === "stethoscope" && <PlantStethoscope />}
              {currentView === "twin" && <DigitalTwin />}
              {currentView === "ai" && <AIAnalysis />}
              {currentView === "alerts" && <AlertsPanel />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default App;
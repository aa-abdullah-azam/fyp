import { Link, useLocation } from "wouter";
import { currentUser } from "../data/mockData";

export default function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/dashboard", icon: "fas fa-home", label: "Dashboard" },
    { href: "/lessons", icon: "fas fa-book-open", label: "Lessons" },
    { href: "/vocabulary", icon: "fas fa-language", label: "Vocabulary" },
    { href: "/speaking", icon: "fas fa-microphone", label: "Speaking Practice" },
    { href: "/listening", icon: "fas fa-headphones", label: "Listening" },
    { href: "/writing", icon: "fas fa-pen", label: "Writing" },
    { href: "/live-sessions", icon: "fas fa-video", label: "Live Sessions" },
    { href: "/community", icon: "fas fa-users", label: "Community" },
    { href: "/certificates", icon: "fas fa-certificate", label: "Certificates" },
  ];

  return (
    <aside className="w-64 bg-white shadow-sm border-r border-gray-200 hidden lg:block">
      <div className="p-6">
        <div className="space-y-6">
          {/* User Profile Card */}
          <div className="bg-gradient-to-r from-primary to-purple-600 rounded-xl p-4 text-white">
            <div className="flex items-center space-x-3">
              <img
                src={currentUser.avatar}
                alt={currentUser.username}
                className="w-12 h-12 rounded-full border-2 border-white/30"
              />
              <div>
                <h3 className="font-semibold">{currentUser.username}</h3>
                <p className="text-sm opacity-90">
                  {currentUser.level.charAt(0).toUpperCase() + currentUser.level.slice(1)} Learner
                </p>
              </div>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-sm mb-1">
                <span>Progress</span>
                <span>68%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: "68%" }}></div>
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <div
                  className={`flex items-center space-x-3 rounded-lg px-3 py-2 transition-colors ${
                    location === item.href
                      ? "text-primary bg-primary/10 font-medium"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <i className={item.icon}></i>
                  <span>{item.label}</span>
                </div>
              </Link>
            ))}
          </nav>

          {/* Quick Stats */}
          <div className="border-t border-gray-200 pt-6">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">This Week</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Lessons Completed</span>
                <span className="text-sm font-semibold text-success">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Study Time</span>
                <span className="text-sm font-semibold text-secondary">4h 32m</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Words Learned</span>
                <span className="text-sm font-semibold text-warning">58</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

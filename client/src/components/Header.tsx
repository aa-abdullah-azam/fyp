import { currentUser } from "../data/mockData";
import { Link, useLocation } from "wouter";

export default function Header() {
  const [location] = useLocation();

  const navItems = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/lessons", label: "Lessons" },
    { href: "/vocabulary", label: "Practice" },
    { href: "/community", label: "Progress" },
    { href: "/community", label: "Community" },
  ];

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <i className="fas fa-graduation-cap text-white text-sm"></i>
              </div>
              <span className="text-xl font-bold text-gray-900">LearnEnglish Pro</span>
            </Link>
            <nav className="hidden md:flex space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${
                    location === item.href
                      ? "text-primary font-medium"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-yellow-50 px-3 py-1 rounded-full">
              <i className="fas fa-fire text-warning"></i>
              <span className="text-sm font-medium text-warning">
                {currentUser.streak} day streak
              </span>
            </div>
            <div className="flex items-center space-x-2 bg-blue-50 px-3 py-1 rounded-full">
              <i className="fas fa-coins text-secondary"></i>
              <span className="text-sm font-medium text-secondary">
                {currentUser.points.toLocaleString()} points
              </span>
            </div>
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt="User profile"
                className="w-10 h-10 rounded-full border-2 border-primary"
              />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-white"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

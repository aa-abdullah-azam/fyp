import { Link, useLocation } from "wouter";

export default function MobileNav() {
  const [location] = useLocation();

  const navItems = [
    { href: "/dashboard", icon: "fas fa-home", label: "Home" },
    { href: "/lessons", icon: "fas fa-book-open", label: "Lessons" },
    { href: "/vocabulary", icon: "fas fa-dumbbell", label: "Practice" },
    { href: "/community", icon: "fas fa-users", label: "Community" },
    { href: "/certificates", icon: "fas fa-user", label: "Profile" },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <div
              className={`flex flex-col items-center py-2 ${
                location === item.href ? "text-primary" : "text-gray-600"
              }`}
            >
              <i className={`${item.icon} text-xl mb-1`}></i>
              <span className="text-xs">{item.label}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";
import { Link, NavLink, useLocation } from "react-router-dom";
import { logo } from "./../assets";

const routes = [
  { name: "Home", url: "/" },
  { name: "About Us", url: "/about" },
  { name: "Get Involved", url: "/get_involved" },
  { name: "Events", url: "/event" },
  { name: "Survivors Month", url: "/survivor" },
  { name: "Resources", url: "/resources" },
  { name: "Contact", url: "/contact" },
];

const desktopLinkClass = ({ isActive }) =>
  `relative rounded-full px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? "text-brand-700 bg-brand-50"
      : "text-ink-soft hover:text-ink hover:bg-sand-100"
  }`;

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer whenever the route changes
  useEffect(() => {
    setShowMenu(false);
  }, [pathname]);

  // Lock body scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = showMenu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showMenu]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-ink/5 bg-white/90 shadow-sm backdrop-blur-md"
          : "bg-white"
      }`}
    >
      <nav className="container flex h-[72px] items-center justify-between gap-6">
        <Link to="/" className="shrink-0" aria-label="Cancer Support Network Foundation home">
          <img
            src={logo}
            alt="Cancer Support Network Foundation"
            className="h-11 w-auto md:h-12"
          />
        </Link>

        <ul className="hidden items-center gap-1 xl:flex">
          {routes.map((route) => (
            <li key={route.url}>
              <NavLink to={route.url} end={route.url === "/"} className={desktopLinkClass}>
                {route.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link to="/support" className="btn-primary hidden px-5 py-2.5 sm:inline-flex">
            <FaHeart className="text-xs" />
            Support Us
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition hover:bg-sand-100 xl:hidden"
            onClick={() => setShowMenu(true)}
            aria-label="Open menu"
            aria-expanded={showMenu}
          >
            <HiMenuAlt3 size={26} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {showMenu && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-ink/50 backdrop-blur-sm xl:hidden"
              onClick={() => setShowMenu(false)}
            />
            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed inset-y-0 right-0 z-50 flex w-[85%] max-w-sm flex-col bg-white shadow-2xl xl:hidden"
            >
              <div className="flex h-[72px] items-center justify-between border-b border-ink/5 px-5">
                <img src={logo} alt="Cancer Support Network Foundation" className="h-10 w-auto" />
                <button
                  type="button"
                  onClick={() => setShowMenu(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-sand-100"
                  aria-label="Close menu"
                >
                  <IoMdClose size={24} />
                </button>
              </div>

              <ul className="flex-1 overflow-y-auto px-3 py-4">
                {routes.map((route) => (
                  <li key={route.url}>
                    <NavLink
                      to={route.url}
                      end={route.url === "/"}
                      className={({ isActive }) =>
                        `block rounded-2xl px-4 py-3.5 text-base font-medium transition ${
                          isActive
                            ? "bg-brand-50 text-brand-700"
                            : "text-ink hover:bg-sand-100"
                        }`
                      }
                    >
                      {route.name}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="border-t border-ink/5 p-5">
                <Link to="/support" className="btn-primary w-full">
                  <FaHeart className="text-xs" />
                  Support Us
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NavBar;

import { useEffect, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import "../../styles/header.css";

const menus = [
  {
    label: "Products & services",
    categories: [
      {
        title: "PLCs & controllers",
        description: "Industrial controllers for coordinating machines, production lines, and plant operations.",
        links: ["Compact PLCs", "Modular controllers", "Safety controllers", "I/O systems"],
      },
      {
        title: "Drives & motor control",
        description: "Drive solutions for precise speed, torque, and motion control.",
        links: ["Variable frequency drives", "Servo drives", "Soft starters", "Motor accessories"],
      },
      {
        title: "HMI & operator interfaces",
        description: "Operator interfaces that make machine status and process controls easy to access.",
        links: ["HMI panels", "Industrial monitors", "Operator stations", "Panel accessories"],
      },
      {
        title: "Sensors & instrumentation",
        description: "Measurement and detection equipment for monitoring industrial processes.",
        links: ["Proximity sensors", "Pressure sensors", "Temperature sensors", "Process instruments"],
      },
      {
        title: "Industrial networking",
        description: "Networking equipment for reliable communication between automation devices.",
        links: ["Industrial switches", "Gateways", "Network security", "Connectivity accessories"],
      },
      {
        title: "Industrial components",
        description: "Components for building, protecting, and maintaining automation systems.",
        links: ["Power supplies", "Circuit protection", "Relays", "Enclosures"],
      },
    ],
  },
  {
    label: "Solutions",
    categories: [
      {
        title: "Industrial automation",
        description: "Integrated automation systems designed around your equipment and production needs.",
        links: ["Factory automation", "Process automation", "System integration", "Modernization"],
      },
      {
        title: "Control systems",
        description: "Coordinate equipment and processes with dependable control architectures.",
        links: ["Machine control", "Process control", "Safety systems", "Remote monitoring"],
      },
      {
        title: "SCADA & HMI",
        description: "Help operators monitor processes and respond to changes with clear information.",
        links: ["SCADA systems", "Operator interfaces", "Data visualization", "Alarm management"],
      },
      {
        title: "Motion & robotics",
        description: "Coordinate motion and robotic equipment for accurate, repeatable operations.",
        links: ["Motion control", "Robotics integration", "Servo systems", "Machine coordination"],
      },
    ],
  },
  {
    label: "Industries",
    categories: [
      {
        title: "Manufacturing",
        description: "Automation solutions for flexible, reliable manufacturing operations.",
        links: ["Production lines", "Machine automation", "Quality monitoring", "Plant connectivity"],
      },
      {
        title: "Automotive",
        description: "Control and automation for repeatable automotive production and assembly.",
        links: ["Assembly systems", "Robotics", "Material handling", "Production monitoring"],
      },
      {
        title: "Food & beverage",
        description: "Automation for processing and packaging environments with demanding requirements.",
        links: ["Process control", "Packaging lines", "Equipment monitoring", "Plant integration"],
      },
      {
        title: "Energy",
        description: "Control and monitoring solutions for energy equipment and infrastructure.",
        links: ["Power monitoring", "Equipment control", "Energy management", "Remote operations"],
      },
    ],
  },
  {
    label: "Support",
    categories: [
      {
        title: "Technical support",
        description: "Get help with product selection, setup, operation, and troubleshooting.",
        links: ["Product assistance", "Troubleshooting", "Repair requests", "Contact support"],
      },
      {
        title: "Documentation",
        description: "Find the technical information needed to install and use your equipment.",
        links: ["Product manuals", "Datasheets", "Software downloads", "Certificates"],
      },
      {
        title: "Service requests",
        description: "Request help with installation, maintenance, repair, or commissioning.",
        links: ["Installation help", "Maintenance", "Repair service", "Commissioning"],
      },
      {
        title: "Frequently asked questions",
        description: "Browse answers to common product and service questions.",
        links: ["Ordering", "Product compatibility", "Returns", "Account help"],
      },
    ],
  },
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="7" />
      <path d="m16 16 5 5" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="7.5" r="4" />
      <path d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  );
}

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null);
  const [selectedTitle, setSelectedTitle] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const headerRef = useRef(null);

  const activeMenu = menus.find((menu) => menu.label === openMenu);
  const selectedCategory =
    activeMenu?.categories.find((category) => category.title === selectedTitle) ??
    activeMenu?.categories[0];

  // Keep --header-height in sync with the real header so the mega menu never covers the nav row
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;

    function syncHeaderHeight() {
      document.documentElement.style.setProperty("--header-height", `${header.offsetHeight}px`);
    }

    syncHeaderHeight();
    const observer = new ResizeObserver(syncHeaderHeight);
    observer.observe(header);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("search-page-active", searchFocused);
    return () => document.body.classList.remove("search-page-active");
  }, [searchFocused]);

  useEffect(() => {
    if (!openMenu) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileNavOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openMenu]);

  function toggleMenu(menu) {
    if (openMenu === menu.label) {
      setOpenMenu(null);
      return;
    }

    setSelectedTitle(menu.categories[0].title);
    setOpenMenu(menu.label);
  }

  function closeMenu() {
    setOpenMenu(null);
    setMobileNavOpen(false);
  }

  return (
    <header ref={headerRef} className="industrial-header">
      <Container fluid className="industrial-header__inner">
        <div className="industrial-header__top">
          <a className="industrial-header__brand" href="/" aria-label="TRI-CORE home">
            <img src="/images/tricore-logo.png.png" alt="TRI-CORE" />
          </a>

          <form
            className="industrial-header__search"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              type="search"
              aria-label="Search"
              placeholder="Search products, solutions, and more"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
            <SearchIcon />
          </form>

          <div className="industrial-header__account">
            <UserIcon />
            <a href="/login">Log in</a>
            <span className="industrial-header__divider" aria-hidden="true" />
            <a href="/register">Register</a>
          </div>

          <button
            className="industrial-header__mobile-toggle"
            type="button"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileNavOpen}
            aria-controls="main-navigation"
            onClick={() => setMobileNavOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <nav
          id="main-navigation"
          className={`industrial-header__nav-row${mobileNavOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <ul className="industrial-header__nav">
            {menus.map((menu) => (
              <li key={menu.label}>
                <button
                  className={`industrial-header__nav-button${openMenu === menu.label ? " is-active" : ""}`}
                  type="button"
                  aria-expanded={openMenu === menu.label}
                  onClick={() => toggleMenu(menu)}
                >
                  {menu.label}
                  <span className="industrial-header__chevron" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <a className="industrial-header__explore" href="/products">
            Explore products <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </Container>

      {activeMenu && selectedCategory && (
        <>
          <section
            className="industrial-mega"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeMenu.label} menu`}
          >
            <div className="industrial-mega__left">
              <div className="industrial-mega__category-list">
                {activeMenu.categories.map((category) => (
                  <button
                    key={category.title}
                    type="button"
                    className={`industrial-mega__category${selectedCategory.title === category.title ? " is-selected" : ""}`}
                    aria-pressed={selectedCategory.title === category.title}
                    onMouseEnter={() => setSelectedTitle(category.title)}
                    onFocus={() => setSelectedTitle(category.title)}
                    onClick={() => setSelectedTitle(category.title)}
                  >
                    <span>{category.title}</span>
                    <span className="industrial-mega__category-arrow" aria-hidden="true">
                      ›
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="industrial-mega__right">
              <button
                className="industrial-mega__close"
                type="button"
                aria-label="Close menu"
                onClick={closeMenu}
              >
                <CloseIcon />
              </button>

              <div className="industrial-mega__details">
                <h2>{selectedCategory.title}</h2>
                <p>{selectedCategory.description}</p>

                <div className="industrial-mega__links">
                  {selectedCategory.links.map((link) => (
                    <a
                      href="#"
                      key={link}
                      onClick={(event) => event.preventDefault()}
                    >
                      {link}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <button
            className="industrial-mega__backdrop"
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
          />
        </>
      )}
    </header>
  );
}
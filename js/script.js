/* ==========================================================================
   INDIA REALTY — MAIN JAVASCRIPT (VANILLA ES6)
   Zero frameworks | Data-driven rendering, filtering, wishlist & validation
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. PROPERTY DATA CATALOGUE
     First 4 properties match the exact Featured Properties specification.
     Additional 6 listings unlock via "View All Properties" or filters.
  ------------------------------------------------------------------------ */
  const PROPERTIES = [
    {
      id: "prop-1",
      featured: true,
      mode: "buy",
      badge: "Sale",
      badgeClass: "badge-sale",
      category: "Apartments",
      title: "2 BHK Apartment",
      location: "Uppal, Hyderabad",
      city: "Hyderabad",
      priceDisplay: "₹75 Lakhs",
      priceValue: 7500000, // INR
      beds: 2,
      baths: 2,
      area: "1,100 sq.ft.",
      facing: "East Facing",
      possession: "Ready to Move",
      rera: "TSRERA Verified",
      image: "images/apartment.jpg",
      alt: "Modern 2 BHK apartment building in Uppal, Hyderabad",
      description:
        "Bright, cross-ventilated 2 BHK apartment in a well-connected gated community just 6 minutes from Uppal Metro Station. Features modular kitchen cabinetry, spacious sit-out balcony, covered stilt parking, and full power backup.",
      amenities: [
        "24/7 CCTV & Gated Security",
        "Covered Car Parking",
        "Lift & Power Backup",
        "Landscaped Park & Jogging Track",
        "Children's Play Area",
        "Rainwater Harvesting",
      ],
    },
    {
      id: "prop-2",
      featured: true,
      mode: "buy",
      badge: "Sale",
      badgeClass: "badge-sale",
      category: "Villas",
      title: "3 BHK Villa",
      location: "Kompally, Hyderabad",
      city: "Hyderabad",
      priceDisplay: "₹1.35 Cr",
      priceValue: 13500000,
      beds: 3,
      baths: 3,
      area: "2,400 sq.ft.",
      facing: "North-East Facing",
      possession: "Ready to Move",
      rera: "TSRERA Verified",
      image: "images/villa.jpg",
      alt: "Luxury 3 BHK independent villa with pool in Kompally, Hyderabad",
      description:
        "Contemporary triplex-style 3 BHK villa crafted inside a serene gated enclave in Kompally. Designed with double-height living spaces, teakwood main entrance, private lawn, terrace lounge, and resort-grade clubhouse access.",
      amenities: [
        "Private Garden & Sit-Out",
        "Clubhouse & Swimming Pool",
        "2 Covered Parking Bays",
        "Solar Water Heater Ready",
        "EV Charging Point",
        "Indoor Games & Gym",
      ],
    },
    {
      id: "prop-3",
      featured: true,
      mode: "rent",
      badge: "Rent",
      badgeClass: "badge-rent",
      category: "Apartments",
      title: "2 BHK Apartment",
      location: "Hitech City, Hyderabad",
      city: "Hyderabad",
      priceDisplay: "₹28,000/month",
      priceValue: 28000, // Monthly rent INR
      beds: 2,
      baths: 2,
      area: "1,200 sq.ft.",
      facing: "West Facing",
      possession: "Immediate Move-In",
      rera: "Owner Verified",
      image: "images/apartment-rent.jpg",
      alt: "Semi-furnished 2 BHK rental apartment living room in Hitech City, Hyderabad",
      description:
        "Stylish semi-furnished 2 BHK residence ideal for IT professionals and young families in the heart of Hitech City. Close to Mindspace, Cyber Towers, Metro Station, top international schools, and dining hubs.",
      amenities: [
        "Wardrobes & Modular Kitchen",
        "High-Speed Fibre Ready",
        "AC Provisions in Bedrooms",
        "Gym & Multipurpose Hall",
        "Dedicated Covered Parking",
        "Zero Brokerage Option",
      ],
    },
    {
      id: "prop-4",
      featured: true,
      mode: "buy",
      badge: "Plot",
      badgeClass: "badge-plot",
      category: "Plots / Land",
      title: "Residential Plot",
      location: "Shamshabad, Hyderabad",
      city: "Hyderabad",
      priceDisplay: "₹35,000/sq.ft.",
      priceValue: 7000000, // Estimate for budget filtering
      beds: 0,
      baths: 0,
      area: "200 sq.yds.",
      facing: "East Corner Plot",
      possession: "Spot Registration",
      rera: "HMDA & RERA Approved",
      image: "images/plot.jpg",
      alt: "HMDA approved open residential plot in Shamshabad, Hyderabad",
      description:
        "Clear-title residential villa plot inside a rapidly appreciating HMDA-approved gated layout near Rajiv Gandhi International Airport and Outer Ring Road Exit 14. Ready for immediate construction with underground utilities.",
      amenities: [
        "40 ft & 33 ft BT Avenue Roads",
        "Underground Electricity & Drainage",
        "Overhead Water Tank",
        "Compound Wall with Arch Gate",
        "Avenue Plantation",
        "Bank Loan Eligible",
      ],
    },
    {
      id: "prop-5",
      featured: false,
      mode: "buy",
      badge: "Sale",
      badgeClass: "badge-sale",
      category: "Commercial",
      title: "Grade-A Office Space",
      location: "Hitech City, Hyderabad",
      city: "Hyderabad",
      priceDisplay: "₹1.85 Cr",
      priceValue: 18500000,
      beds: 0,
      baths: 2,
      area: "1,850 sq.ft.",
      facing: "North Facing",
      possession: "Ready to Fit-Out",
      rera: "TSRERA Verified",
      image: "images/commercial.jpg",
      alt: "Modern glass commercial office building in Hitech City, Hyderabad",
      description:
        "Premium glass-facade commercial office floor plate suited for startups, corporate headquarters, or high-yield rental investors. Assured footfall, LEED-certified building management, and seamless metro connectivity.",
      amenities: [
        "High-Speed Destination Lifts",
        "100% DG Power Backup",
        "Centralized HVAC",
        "Cafeteria & Business Lounge",
        "Visitor Parking Plaza",
        "Fire Safety Compliant",
      ],
    },
    {
      id: "prop-6",
      featured: false,
      mode: "buy",
      badge: "Sale",
      badgeClass: "badge-sale",
      category: "Retail / Shops",
      title: "High-Street Retail Shop",
      location: "Indiranagar, Bengaluru",
      city: "Bengaluru",
      priceDisplay: "₹1.25 Cr",
      priceValue: 12500000,
      beds: 0,
      baths: 1,
      area: "780 sq.ft.",
      facing: "Main Road Facing",
      possession: "Ready to Occupy",
      rera: "RERA Verified",
      image: "images/retail.jpg",
      alt: "High-street retail shop showroom in Indiranagar, Bengaluru",
      description:
        "Prime ground-floor corner retail showroom located on Indiranagar's high-footfall commercial corridor. Ideal for flagship boutiques, cafés, wellness studios, or long-lease branded outlets with strong rental yields.",
      amenities: [
        "Double-Height Glass Frontage",
        "Dedicated Signage Fascia",
        "Customer Parking Bays",
        "24/7 Power & Water Supply",
        "High Pedestrian Footfall",
        "Clear Commercial Title",
      ],
    },
    {
      id: "prop-7",
      featured: false,
      mode: "buy",
      badge: "Sale",
      badgeClass: "badge-sale",
      category: "Farm Houses",
      title: "Luxury Weekend Farm House",
      location: "Moinabad, Hyderabad",
      city: "Hyderabad",
      priceDisplay: "₹2.40 Cr",
      priceValue: 24000000,
      beds: 3,
      baths: 4,
      area: "6,500 sq.ft.",
      facing: "East Facing",
      possession: "Ready to Move",
      rera: "Clear Title",
      image: "images/farm-house.jpg",
      alt: "Modern weekend farmhouse with pool and lawn in Moinabad, Hyderabad",
      description:
        "Idyllic green farmhouse retreat nestled amid mango orchards and mature palms in Moinabad, just 35 minutes from Financial District. Features a private swimming pool, shaded wooden deck, outdoor BBQ lawn, and caretaker room.",
      amenities: [
        "Private Swimming Pool",
        "Lush Organic Orchard Lawn",
        "Gazebo & Outdoor Dining Deck",
        "Borewell & Drip Irrigation",
        "Boundary Fencing & Gate",
        "Solar Lighting Throughout",
      ],
    },
    {
      id: "prop-8",
      featured: false,
      mode: "projects",
      badge: "Project",
      badgeClass: "badge-project",
      category: "Apartments",
      title: "Skyline Heights Township",
      location: "Gachibowli, Hyderabad",
      city: "Hyderabad",
      priceDisplay: "₹95 Lakhs",
      priceValue: 9500000,
      beds: 3,
      baths: 3,
      area: "1,620 sq.ft.",
      facing: "East & West Units",
      possession: "Dec 2027 (New Launch)",
      rera: "RERA Approved Project",
      image: "images/projects.jpg",
      alt: "Skyline Heights gated township project in Gachibowli, Hyderabad",
      description:
        "An iconic 12-acre gated residential township offering smart 3 BHK sky-residences overlooking 70% open landscaped greens. Flexible construction-linked payment plan with early-bird pricing and zero hidden brokerage.",
      amenities: [
        "45,000 sq.ft. Grand Clubhouse",
        "Temperature-Controlled Pool",
        "Co-Working Lounge & Creche",
        "Amphitheatre & Pet Park",
        "Multi-Tier Smart Security",
        "EV Parking Infrastructure",
      ],
    },
    {
      id: "prop-9",
      featured: false,
      mode: "rent",
      badge: "Rent",
      badgeClass: "badge-rent",
      category: "Apartments",
      title: "3 BHK Lakeview Apartment",
      location: "Powai, Mumbai",
      city: "Mumbai",
      priceDisplay: "₹72,000/month",
      priceValue: 72000,
      beds: 3,
      baths: 3,
      area: "1,480 sq.ft.",
      facing: "Lake Facing",
      possession: "Available Now",
      rera: "Owner Verified",
      image: "images/apartment.jpg",
      alt: "Modern 3 BHK apartment for rent in Powai, Mumbai",
      description:
        "Elevated family residence in Powai featuring unobstructed skyline views, sleek Italian marble flooring, modular kitchen appliances, and serene access to jogging promenades, hospitals, and corporate hubs.",
      amenities: [
        "Semi-Furnished Interiors",
        "2 Stilt Parking Spots",
        "Fitness Centre & Yoga Deck",
        "Concierge Lobby Service",
        "High-Speed Elevators",
        "24/7 Security Intercom",
      ],
    },
    {
      id: "prop-10",
      featured: false,
      mode: "projects",
      badge: "Project",
      badgeClass: "badge-project",
      category: "Villas",
      title: "4 BHK Courtyard Villa",
      location: "Kharadi, Pune",
      city: "Pune",
      priceDisplay: "₹2.15 Cr",
      priceValue: 21500000,
      beds: 4,
      baths: 4,
      area: "3,050 sq.ft.",
      facing: "East Facing",
      possession: "Mar 2028 (Pre-Launch)",
      rera: "MahaRERA Approved",
      image: "images/villa-why.jpg",
      alt: "Contemporary 4 BHK villa project in Kharadi, Pune",
      description:
        "Limited-edition 4 BHK courtyard villas in Pune's thriving IT hub of Kharadi. Thoughtfully designed with sunlit private decks, home office suite, double-height dining atrium, and smart home automation.",
      amenities: [
        "Private Plunge Pool Option",
        "Home Automation Ready",
        "Tennis & Pickleball Courts",
        "Organic Wellness Garden",
        "Underground Power Cabling",
        "Easy IT Park Connectivity",
      ],
    },
  ];

  /* Budget options adapt cleanly when switching Buy / Rent / Projects */
  const BUDGET_OPTIONS = {
    buy: [
      { value: "all", label: "Any Budget" },
      { value: "under-50l", label: "Under ₹50 Lakhs" },
      { value: "50l-1cr", label: "₹50 Lakhs – ₹1 Cr" },
      { value: "1cr-2cr", label: "₹1 Cr – ₹2 Cr" },
      { value: "above-2cr", label: "Above ₹2 Cr" },
    ],
    rent: [
      { value: "all", label: "Any Monthly Rent" },
      { value: "under-35k", label: "Under ₹35,000/mo" },
      { value: "35k-60k", label: "₹35,000 – ₹60,000/mo" },
      { value: "above-60k", label: "Above ₹60,000/mo" },
    ],
    projects: [
      { value: "all", label: "Any Project Budget" },
      { value: "under-1cr", label: "Under ₹1 Cr" },
      { value: "1cr-2cr", label: "₹1 Cr – ₹2 Cr" },
      { value: "above-2cr", label: "Above ₹2 Cr" },
    ],
    sell: [
      { value: "all", label: "Expected Value" },
      { value: "under-50l", label: "Under ₹50 Lakhs" },
      { value: "50l-1cr", label: "₹50 Lakhs – ₹1 Cr" },
      { value: "1cr-2cr", label: "₹1 Cr – ₹2 Cr" },
      { value: "above-2cr", label: "Above ₹2 Cr" },
    ],
  };

  const TAB_NOTES = {
    buy: "Showing verified homes, villas, commercial spaces & plots across Hyderabad and top Indian metros.",
    rent: "Discover ready-to-move rental apartments and workspaces with fair, transparent lease terms.",
    sell: "Select your city, property type & expected value to request a free expert valuation from our team.",
    projects: "Explore RERA-approved new-launch gated townships with flexible payment plans.",
  };

  const LEGAL_CONTENT = {
    privacy: {
      title: "Privacy Policy",
      html: `
        <p>India Realty respects your privacy and is committed to protecting the personal details you share through our inquiry form.</p>
        <p>Information such as your name, email address, phone number, and property requirements is used strictly to respond to your inquiry, arrange site visits, and provide personalized real estate recommendations.</p>
        <p>Your saved wishlist favourites are stored locally inside your browser using <code>localStorage</code> and are never uploaded to third-party trackers. We never sell or rent your personal contact information.</p>
      `,
    },
    terms: {
      title: "Terms & Conditions",
      html: `
        <p>All property details, prices, floor areas, and availability listed on India Realty are indicative and curated for informational guidance. Final terms are subject to developer/owner confirmation and legal verification.</p>
        <p>We encourage prospective buyers and tenants to independently verify RERA registration numbers, approved layout plans, and statutory documents prior to entering any financial commitment.</p>
        <p>By submitting an inquiry form, you consent to being contacted by an authorized India Realty advisor via phone or email regarding your request.</p>
      `,
    },
  };

  /* ------------------------------------------------------------------------
     2. STATE & STORAGE HELPERS
  ------------------------------------------------------------------------ */
  const STORAGE_KEY = "india_realty_wishlist_v1";

  const state = {
    tab: "buy",
    city: "all",
    type: "all",
    budget: "all",
    category: "all",
    showAll: false,
    onlySaved: false,
    searchApplied: false,
    wishlist: loadWishlist(),
    activeModalId: null,
  };

  function loadWishlist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveWishlist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.wishlist));
    } catch {
      // Ignore storage quota/privacy restrictions gracefully
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     3. DOM REFERENCES
  ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const mainNav = document.getElementById("mainNav");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navBackdrop = document.getElementById("navBackdrop");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const searchTabs = Array.from(document.querySelectorAll(".search-tab"));
  const heroSearchForm = document.getElementById("heroSearchForm");
  const searchCity = document.getElementById("searchCity");
  const searchType = document.getElementById("searchType");
  const searchBudget = document.getElementById("searchBudget");
  const budgetLabel = document.getElementById("budgetLabel");
  const heroSearchBtn = document.getElementById("heroSearchBtn");
  const searchTabNote = document.getElementById("searchTabNote");

  const categoryCards = Array.from(document.querySelectorAll(".category-card"));
  const propertiesGrid = document.getElementById("propertiesGrid");
  const propertiesStatusText = document.getElementById("propertiesStatusText");
  const propertiesEmptyState = document.getElementById("propertiesEmptyState");
  const emptyStateMessage = document.getElementById("emptyStateMessage");
  const activeFiltersBar = document.getElementById("activeFiltersBar");
  const activeFilterChip = document.getElementById("activeFilterChip");
  const clearFiltersBtn = document.getElementById("clearFiltersBtn");
  const emptyResetBtn = document.getElementById("emptyResetBtn");
  const wishlistFilterBtn = document.getElementById("wishlistFilterBtn");
  const wishlistCount = document.getElementById("wishlistCount");
  const viewAllLinkTop = document.getElementById("viewAllLinkTop");
  const viewAllPropertiesBtn = document.getElementById("viewAllPropertiesBtn");
  const viewAllBtnText = document.getElementById("viewAllBtnText");
  const exploreProjectsBtn = document.getElementById("exploreProjectsBtn");

  // Property Details Modal
  const propertyModal = document.getElementById("propertyModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalImage = document.getElementById("modalImage");
  const modalBadge = document.getElementById("modalBadge");
  const modalWishlistBtn = document.getElementById("modalWishlistBtn");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalLocation = document.getElementById("modalLocation");
  const modalPrice = document.getElementById("modalPrice");
  const modalRera = document.getElementById("modalRera");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalDescription = document.getElementById("modalDescription");
  const modalAmenities = document.getElementById("modalAmenities");
  const modalEnquireBtn = document.getElementById("modalEnquireBtn");

  // Legal Modal
  const legalModal = document.getElementById("legalModal");
  const legalCloseBtn = document.getElementById("legalCloseBtn");
  const legalDoneBtn = document.getElementById("legalDoneBtn");
  const legalModalTitle = document.getElementById("legalModalTitle");
  const legalModalContent = document.getElementById("legalModalContent");

  // Contact Form
  const contactForm = document.getElementById("contactForm");
  const contactName = document.getElementById("contactName");
  const contactEmail = document.getElementById("contactEmail");
  const contactPhone = document.getElementById("contactPhone");
  const contactMessage = document.getElementById("contactMessage");
  const contactSuccess = document.getElementById("contactSuccess");
  const contactSuccessText = document.getElementById("contactSuccessText");

  // Misc
  const backToTopBtn = document.getElementById("backToTopBtn");
  const toastEl = document.getElementById("toast");
  const currentYearEl = document.getElementById("currentYear");

  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     4. TOAST HELPER
  ------------------------------------------------------------------------ */
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     5. STICKY HEADER, BACK TO TOP & SCROLL SPY
  ------------------------------------------------------------------------ */
  function handleScroll() {
    const y = window.scrollY;
    siteHeader.classList.toggle("scrolled", y > 24);
    backToTopBtn.hidden = y < 480;
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Active Navigation Highlighting via IntersectionObserver
  const sectionIds = ["home", "properties", "projects", "services", "about", "testimonials", "contact"];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      link.classList.toggle("active", target === `#${id}`);
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveNav(visible[0].target.id);
        }
      },
      {
        rootMargin: "-32% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     6. RESPONSIVE MOBILE NAVIGATION
  ------------------------------------------------------------------------ */
  function toggleMobileNav(open) {
    const isOpen = typeof open === "boolean" ? open : !mainNav.classList.contains("is-open");
    mainNav.classList.toggle("is-open", isOpen);
    hamburgerBtn.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    navBackdrop.hidden = !isOpen;
    document.body.classList.toggle("no-scroll", isOpen);
  }

  hamburgerBtn.addEventListener("click", () => toggleMobileNav());
  navBackdrop.addEventListener("click", () => toggleMobileNav(false));

  // Smooth scrolling for all in-page anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      if (mainNav.classList.contains("is-open")) {
        toggleMobileNav(false);
      }

      // Optional prefill for enquiry links
      const prefill = anchor.getAttribute("data-enquiry-prefill");
      if (prefill && contactMessage) {
        contactMessage.value = prefill;
        clearFieldError(contactMessage, "messageError");
      }

      // Optional footer category quick filter
      const footerCategory = anchor.getAttribute("data-footer-category");
      if (footerCategory) {
        applyCategoryFilter(footerCategory, false);
      }

      const headerOffset = siteHeader.offsetHeight + 8;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    });
  });

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const headerOffset = siteHeader.offsetHeight + 8;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  /* ------------------------------------------------------------------------
     7. SEARCH TABS (BUY / RENT / SELL / PROJECTS)
  ------------------------------------------------------------------------ */
  function updateBudgetOptions(tab) {
    const opts = BUDGET_OPTIONS[tab] || BUDGET_OPTIONS.buy;
    searchBudget.innerHTML = opts
      .map((o) => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`)
      .join("");
    budgetLabel.textContent = tab === "rent" ? "Monthly Rent" : tab === "sell" ? "Expected Price" : "Budget";
  }

  function setSearchTab(tab) {
    state.tab = tab;
    searchTabs.forEach((btn) => {
      const isMatch = btn.dataset.tab === tab;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    updateBudgetOptions(tab);
    searchTabNote.textContent = TAB_NOTES[tab] || TAB_NOTES.buy;

    const btnTextSpan = heroSearchBtn.querySelector("span");
    if (btnTextSpan) {
      btnTextSpan.textContent =
        tab === "sell" ? "Request Valuation" : tab === "projects" ? "Search Projects" : "Search Properties";
    }
  }

  searchTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      setSearchTab(btn.dataset.tab);
    });
  });

  heroSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const city = searchCity.value;
    const type = searchType.value;
    const budget = searchBudget.value;

    // If user chooses "Sell", pre-fill the inquiry form and scroll to Contact
    if (state.tab === "sell") {
      const chosenCity = city === "all" ? "Hyderabad" : city;
      const chosenType = type === "all" ? "property" : type;
      const budgetText = searchBudget.options[searchBudget.selectedIndex]?.text || "";
      const expectedPart = budget !== "all" ? ` with an expected valuation of ${budgetText}` : "";
      contactMessage.value = `I would like to sell my ${chosenType} in ${chosenCity}${expectedPart}. Please arrange a free property valuation.`;
      clearFieldError(contactMessage, "messageError");
      showToast("Valuation inquiry pre-filled! Just add your contact details.");
      scrollToSection("contact");
      contactName.focus({ preventScroll: true });
      return;
    }

    state.city = city;
    state.type = type;
    state.budget = budget;
    state.category = type; // Keep category cards visually synced
    state.onlySaved = false;
    state.searchApplied = true;
    state.showAll = true;

    syncCategoryCardUI();
    renderProperties();
    scrollToSection("properties");
  });

  /* ------------------------------------------------------------------------
     8. FILTERING LOGIC
  ------------------------------------------------------------------------ */
  function matchesBudget(prop) {
    if (state.budget === "all") return true;
    const v = prop.priceValue;

    if (prop.mode === "rent") {
      if (state.budget === "under-35k") return v < 35000;
      if (state.budget === "35k-60k") return v >= 35000 && v <= 60000;
      if (state.budget === "above-60k") return v > 60000;
      return true;
    }

    if (state.budget === "under-50l") return v < 5000000;
    if (state.budget === "50l-1cr") return v >= 5000000 && v <= 10000000;
    if (state.budget === "under-1cr") return v < 10000000;
    if (state.budget === "1cr-2cr") return v >= 10000000 && v <= 20000000;
    if (state.budget === "above-2cr") return v > 20000000;
    return true;
  }

  function getFilteredProperties() {
    // Wishlist filter takes priority cleanly
    if (state.onlySaved) {
      return PROPERTIES.filter((p) => state.wishlist.includes(p.id));
    }

    // Default landing view: show exact 4 featured cards
    if (!state.searchApplied && state.category === "all" && !state.showAll) {
      return PROPERTIES.filter((p) => p.featured);
    }

    // View All without active search/category filters
    if (!state.searchApplied && state.category === "all" && state.showAll) {
      return [...PROPERTIES];
    }

    return PROPERTIES.filter((prop) => {
      if (state.searchApplied && state.tab !== "all") {
        if (state.tab === "rent" && prop.mode !== "rent") return false;
        if (state.tab === "projects" && prop.mode !== "projects") return false;
        if (state.tab === "buy" && prop.mode !== "buy" && prop.mode !== "projects") return false;
      }

      if (state.city !== "all" && prop.city !== state.city) return false;
      if (state.category !== "all" && prop.category !== state.category) return false;
      if (state.searchApplied && !matchesBudget(prop)) return false;

      return true;
    });
  }

  function syncCategoryCardUI() {
    categoryCards.forEach((card) => {
      const active = card.dataset.category === state.category;
      card.classList.toggle("active", active);
      card.setAttribute("aria-pressed", String(active));
    });
  }

  function applyCategoryFilter(category, doScroll = true) {
    // Clicking the already active category toggles back to default
    if (state.category === category && !state.searchApplied && !state.onlySaved) {
      state.category = "all";
      state.showAll = false;
    } else {
      state.category = category;
      state.type = category;
      state.city = "all";
      state.budget = "all";
      state.onlySaved = false;
      state.searchApplied = false;
      state.showAll = true;
      searchCity.value = "all";
      searchType.value = category;
      searchBudget.value = "all";
    }

    syncCategoryCardUI();
    renderProperties();

    if (doScroll) {
      scrollToSection("properties");
    }
  }

  categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      applyCategoryFilter(card.dataset.category, true);
    });
  });

  function resetAllFilters(showAllAfter = false) {
    state.tab = "buy";
    state.city = "all";
    state.type = "all";
    state.budget = "all";
    state.category = "all";
    state.onlySaved = false;
    state.searchApplied = false;
    state.showAll = showAllAfter;

    setSearchTab("buy");
    searchCity.value = "all";
    searchType.value = "all";
    searchBudget.value = "all";
    syncCategoryCardUI();
    renderProperties();
  }

  clearFiltersBtn.addEventListener("click", () => resetAllFilters(false));
  emptyResetBtn.addEventListener("click", () => resetAllFilters(true));

  /* View All Properties Toggle */
  function handleViewAllToggle() {
    if (state.onlySaved || state.searchApplied || state.category !== "all") {
      resetAllFilters(true);
      return;
    }
    state.showAll = !state.showAll;
    renderProperties();
    if (!state.showAll) {
      scrollToSection("properties");
    }
  }

  viewAllPropertiesBtn.addEventListener("click", handleViewAllToggle);
  viewAllLinkTop.addEventListener("click", handleViewAllToggle);

  /* Projects Spotlight Button */
  if (exploreProjectsBtn) {
    exploreProjectsBtn.addEventListener("click", () => {
      setSearchTab("projects");
      state.city = "all";
      state.type = "all";
      state.budget = "all";
      state.category = "all";
      state.onlySaved = false;
      state.searchApplied = true;
      state.showAll = true;
      searchCity.value = "all";
      searchType.value = "all";
      syncCategoryCardUI();
      renderProperties();
      scrollToSection("properties");
    });
  }

  /* Service Card Quick Actions */
  document.querySelectorAll("[data-service-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.serviceAction;
      if (action === "sell") {
        setSearchTab("sell");
        contactMessage.value =
          "I would like to list and sell my property with India Realty. Please contact me for a free valuation.";
        clearFieldError(contactMessage, "messageError");
        scrollToSection("contact");
        contactName.focus({ preventScroll: true });
        return;
      }

      setSearchTab(action);
      state.city = "all";
      state.type = "all";
      state.budget = "all";
      state.category = "all";
      state.onlySaved = false;
      state.searchApplied = action !== "buy";
      state.showAll = true;
      searchCity.value = "all";
      searchType.value = "all";
      syncCategoryCardUI();
      renderProperties();
      scrollToSection("properties");
    });
  });

  /* Wishlist Filter Button */
  wishlistFilterBtn.addEventListener("click", () => {
    state.onlySaved = !state.onlySaved;
    renderProperties();
  });

  /* ------------------------------------------------------------------------
     9. DYNAMIC PROPERTY CARD RENDERING
  ------------------------------------------------------------------------ */
  function buildSpecsHtml(prop) {
    const parts = [];
    if (prop.beds > 0) {
      parts.push(`
        <span class="spec-item">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>
          </svg>
          ${prop.beds} Beds
        </span>
      `);
    }
    if (prop.baths > 0) {
      parts.push(`
        <span class="spec-item">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>
            <line x1="2" y1="12" x2="22" y2="12"/>
          </svg>
          ${prop.baths} Baths
        </span>
      `);
    }
    if (prop.beds === 0 && prop.baths === 0) {
      parts.push(`
        <span class="spec-item">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          ${escapeHtml(prop.facing)}
        </span>
      `);
    }
    parts.push(`
      <span class="spec-item">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="15 3 21 3 21 9"/>
          <polyline points="9 21 3 21 3 15"/>
          <line x1="21" y1="3" x2="14" y2="10"/>
          <line x1="3" y1="21" x2="10" y2="14"/>
        </svg>
        ${escapeHtml(prop.area)}
      </span>
    `);
    return parts.join("");
  }

  function renderProperties() {
    const list = getFilteredProperties();

    // Update wishlist counter & button state
    wishlistCount.textContent = String(state.wishlist.length);
    wishlistFilterBtn.classList.toggle("active", state.onlySaved);
    wishlistFilterBtn.setAttribute("aria-pressed", String(state.onlySaved));

    // Build active filter description chip
    const activeLabels = [];
    if (state.onlySaved) {
      activeLabels.push("Saved Favourites");
    } else {
      if (state.searchApplied && state.tab !== "buy") {
        activeLabels.push(state.tab === "rent" ? "For Rent" : "New Projects");
      }
      if (state.city !== "all") activeLabels.push(state.city);
      if (state.category !== "all") activeLabels.push(state.category);
      if (state.searchApplied && state.budget !== "all") {
        activeLabels.push(searchBudget.options[searchBudget.selectedIndex]?.text || state.budget);
      }
    }

    const hasFilter = activeLabels.length > 0;
    activeFiltersBar.hidden = !hasFilter;
    if (hasFilter) {
      activeFilterChip.textContent = activeLabels.join(" • ");
    }

    // Status line copy
    if (state.onlySaved) {
      propertiesStatusText.textContent =
        list.length > 0
          ? `Showing ${list.length} saved propert${list.length === 1 ? "y" : "ies"} from your favourites.`
          : "You haven't saved any properties yet. Click the heart icon on any listing to save it.";
    } else if (hasFilter) {
      propertiesStatusText.textContent = `Found ${list.length} matching propert${list.length === 1 ? "y" : "ies"} for your selection.`;
    } else if (state.showAll) {
      propertiesStatusText.textContent = `Showing all ${list.length} verified properties across Hyderabad, Bengaluru, Mumbai & Pune.`;
    } else {
      propertiesStatusText.textContent =
        "Showing 4 featured properties in Hyderabad — verified and ready for site visits.";
    }

    // View All button label
    const showingFullDefault = !hasFilter && state.showAll;
    viewAllBtnText.textContent = showingFullDefault ? "Show Featured Only" : "View All Properties";
    const topLabel = viewAllLinkTop.querySelector("span");
    if (topLabel) {
      topLabel.textContent = showingFullDefault ? "Show Featured Only" : `View All Properties (${PROPERTIES.length})`;
    }

    // Toggle empty state vs cards
    if (list.length === 0) {
      propertiesGrid.innerHTML = "";
      propertiesEmptyState.hidden = false;
      emptyStateMessage.textContent = state.onlySaved
        ? "Tap the heart icon on any property card to bookmark favourites for easy comparison."
        : "Try adjusting your city, property type, or budget filter to explore more verified listings.";
      return;
    }

    propertiesEmptyState.hidden = true;
    propertiesGrid.innerHTML = list
      .map((prop) => {
        const isSaved = state.wishlist.includes(prop.id);
        return `
          <article class="property-card" data-id="${escapeHtml(prop.id)}">
            <div class="property-media">
              <img src="${escapeHtml(prop.image)}" alt="${escapeHtml(prop.alt)}" loading="lazy" />
              <span class="badge ${escapeHtml(prop.badgeClass)}">${escapeHtml(prop.badge)}</span>
              <button
                type="button"
                class="wishlist-btn ${isSaved ? "saved" : ""}"
                data-wishlist-id="${escapeHtml(prop.id)}"
                aria-label="${isSaved ? "Remove from favourites" : "Save to favourites"}: ${escapeHtml(prop.title)}"
                aria-pressed="${isSaved}"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>
            <div class="property-body">
              <div class="property-price">${escapeHtml(prop.priceDisplay)}</div>
              <h3 class="property-title">${escapeHtml(prop.title)}</h3>
              <p class="property-location">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>${escapeHtml(prop.location)}</span>
              </p>
              <div class="property-specs">
                ${buildSpecsHtml(prop)}
              </div>
              <div class="property-footer">
                <button type="button" class="property-details-btn" data-details-id="${escapeHtml(prop.id)}">
                  <span>View Details</span>
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     10. WISHLIST TOGGLE (LOCALSTORAGE PERSISTED)
  ------------------------------------------------------------------------ */
  function toggleWishlist(propId) {
    const prop = PROPERTIES.find((p) => p.id === propId);
    if (!prop) return;

    const idx = state.wishlist.indexOf(propId);
    if (idx === -1) {
      state.wishlist.push(propId);
      showToast(`Saved "${prop.title}" to your favourites.`);
    } else {
      state.wishlist.splice(idx, 1);
      showToast(`Removed "${prop.title}" from favourites.`);
    }

    saveWishlist();
    renderProperties();

    // Sync modal wishlist button if currently open
    if (state.activeModalId === propId) {
      const isSaved = state.wishlist.includes(propId);
      modalWishlistBtn.classList.toggle("saved", isSaved);
      modalWishlistBtn.setAttribute("aria-pressed", String(isSaved));
    }
  }

  /* Delegated click handler inside properties grid */
  propertiesGrid.addEventListener("click", (e) => {
    const wishBtn = e.target.closest("[data-wishlist-id]");
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.wishlistId);
      return;
    }

    const detailsBtn = e.target.closest("[data-details-id]");
    if (detailsBtn) {
      openPropertyModal(detailsBtn.dataset.detailsId);
    }
  });

  /* ------------------------------------------------------------------------
     11. PROPERTY DETAILS MODAL
  ------------------------------------------------------------------------ */
  function openPropertyModal(propId) {
    const prop = PROPERTIES.find((p) => p.id === propId);
    if (!prop) return;

    state.activeModalId = prop.id;
    modalImage.src = prop.image;
    modalImage.alt = prop.alt;
    modalBadge.textContent = prop.badge;
    modalBadge.className = `badge ${prop.badgeClass}`;
    modalCategory.textContent = prop.category;
    modalTitle.textContent = prop.title;
    modalLocation.textContent = prop.location;
    modalPrice.textContent = prop.priceDisplay;
    modalRera.textContent = prop.rera;
    modalDescription.textContent = prop.description;

    const isSaved = state.wishlist.includes(prop.id);
    modalWishlistBtn.classList.toggle("saved", isSaved);
    modalWishlistBtn.setAttribute("aria-pressed", String(isSaved));

    const specBoxes = [
      { label: "Total Area", value: prop.area },
      { label: "Facing", value: prop.facing },
      { label: "Possession", value: prop.possession },
    ];
    if (prop.beds > 0) {
      specBoxes.unshift({ label: "Configuration", value: `${prop.beds} BHK • ${prop.baths} Baths` });
    } else {
      specBoxes.unshift({ label: "Property Type", value: prop.category });
    }

    modalSpecs.innerHTML = specBoxes
      .map(
        (s) => `
        <div class="modal-spec-box">
          <strong>${escapeHtml(s.value)}</strong>
          <span>${escapeHtml(s.label)}</span>
        </div>
      `
      )
      .join("");

    modalAmenities.innerHTML = prop.amenities
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    propertyModal.hidden = false;
    document.body.classList.add("no-scroll");
    modalCloseBtn.focus({ preventScroll: true });
  }

  function closePropertyModal() {
    propertyModal.hidden = true;
    state.activeModalId = null;
    if (legalModal.hidden && !mainNav.classList.contains("is-open")) {
      document.body.classList.remove("no-scroll");
    }
  }

  modalCloseBtn.addEventListener("click", closePropertyModal);
  propertyModal.addEventListener("click", (e) => {
    if (e.target === propertyModal) closePropertyModal();
  });

  modalWishlistBtn.addEventListener("click", () => {
    if (state.activeModalId) {
      toggleWishlist(state.activeModalId);
    }
  });

  modalEnquireBtn.addEventListener("click", () => {
    const prop = PROPERTIES.find((p) => p.id === state.activeModalId);
    closePropertyModal();
    if (prop) {
      contactMessage.value = `I am interested in "${prop.title}" at ${prop.location} (${prop.priceDisplay}). Please share more details and schedule a site visit.`;
      clearFieldError(contactMessage, "messageError");
    }
    scrollToSection("contact");
    setTimeout(() => contactName.focus({ preventScroll: true }), 450);
  });

  /* ------------------------------------------------------------------------
     12. LEGAL MODAL (PRIVACY POLICY / TERMS & CONDITIONS)
  ------------------------------------------------------------------------ */
  function openLegalModal(type) {
    const data = LEGAL_CONTENT[type];
    if (!data) return;
    legalModalTitle.textContent = data.title;
    legalModalContent.innerHTML = data.html;
    legalModal.hidden = false;
    document.body.classList.add("no-scroll");
    legalCloseBtn.focus({ preventScroll: true });
  }

  function closeLegalModal() {
    legalModal.hidden = true;
    if (propertyModal.hidden && !mainNav.classList.contains("is-open")) {
      document.body.classList.remove("no-scroll");
    }
  }

  document.querySelectorAll("[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => openLegalModal(btn.dataset.legal));
  });

  legalCloseBtn.addEventListener("click", closeLegalModal);
  legalDoneBtn.addEventListener("click", closeLegalModal);
  legalModal.addEventListener("click", (e) => {
    if (e.target === legalModal) closeLegalModal();
  });

  /* Social link friendly notice */
  document.querySelectorAll("[data-social]").forEach((link) => {
    link.addEventListener("click", () => {
      showToast(`Connect with India Realty on ${link.dataset.social} — send us an inquiry below!`);
    });
  });

  /* Escape key closes active modal or mobile nav */
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!propertyModal.hidden) closePropertyModal();
    else if (!legalModal.hidden) closeLegalModal();
    else if (mainNav.classList.contains("is-open")) toggleMobileNav(false);
  });

  /* ------------------------------------------------------------------------
     13. CONTACT FORM VALIDATION & SUBMISSION
  ------------------------------------------------------------------------ */
  function setFieldError(inputEl, errorId, message) {
    const group = inputEl.closest(".form-group");
    const errEl = document.getElementById(errorId);
    if (group) group.classList.add("invalid");
    if (errEl) errEl.textContent = message;
  }

  function clearFieldError(inputEl, errorId) {
    const group = inputEl.closest(".form-group");
    const errEl = document.getElementById(errorId);
    if (group) group.classList.remove("invalid");
    if (errEl) errEl.textContent = "";
  }

  function validateName() {
    const val = contactName.value.trim();
    if (!val) {
      setFieldError(contactName, "nameError", "Please enter your full name.");
      return false;
    }
    if (val.length < 2) {
      setFieldError(contactName, "nameError", "Name must be at least 2 characters.");
      return false;
    }
    clearFieldError(contactName, "nameError");
    return true;
  }

  function validateEmail() {
    const val = contactEmail.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!val) {
      setFieldError(contactEmail, "emailError", "Please enter your email address.");
      return false;
    }
    if (!emailPattern.test(val)) {
      setFieldError(contactEmail, "emailError", "Please enter a valid email address.");
      return false;
    }
    clearFieldError(contactEmail, "emailError");
    return true;
  }

  function validatePhone() {
    const val = contactPhone.value.trim();
    const digitsOnly = val.replace(/\D/g, "");
    if (!val) {
      setFieldError(contactPhone, "phoneError", "Please enter your phone number.");
      return false;
    }
    // Accept 10-digit Indian mobile numbers or +91 prefixed numbers (10–13 digits)
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setFieldError(contactPhone, "phoneError", "Please enter a valid 10-digit phone number.");
      return false;
    }
    clearFieldError(contactPhone, "phoneError");
    return true;
  }

  function validateMessage() {
    const val = contactMessage.value.trim();
    if (!val) {
      setFieldError(contactMessage, "messageError", "Please enter your message or requirement.");
      return false;
    }
    if (val.length < 10) {
      setFieldError(contactMessage, "messageError", "Please share at least 10 characters so we can assist you.");
      return false;
    }
    clearFieldError(contactMessage, "messageError");
    return true;
  }

  // Real-time clear & blur validation
  contactName.addEventListener("blur", validateName);
  contactEmail.addEventListener("blur", validateEmail);
  contactPhone.addEventListener("blur", validatePhone);
  contactMessage.addEventListener("blur", validateMessage);

  [
    [contactName, "nameError"],
    [contactEmail, "emailError"],
    [contactPhone, "phoneError"],
    [contactMessage, "messageError"],
  ].forEach(([input, errId]) => {
    input.addEventListener("input", () => {
      if (input.closest(".form-group")?.classList.contains("invalid")) {
        clearFieldError(input, errId);
      }
      if (!contactSuccess.hidden) {
        contactSuccess.hidden = true;
      }
    });
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const okName = validateName();
    const okEmail = validateEmail();
    const okPhone = validatePhone();
    const okMessage = validateMessage();

    if (!okName || !okEmail || !okPhone || !okMessage) {
      contactSuccess.hidden = true;
      const firstInvalid = contactForm.querySelector(".invalid input, .invalid textarea");
      if (firstInvalid) firstInvalid.focus();
      showToast("Please fix the highlighted fields before submitting.");
      return;
    }

    const senderName = contactName.value.trim();
    contactSuccessText.textContent = `Thank you, ${senderName}! Your inquiry has been received. Our Hyderabad advisory team will call or email you within 2 business hours.`;
    contactSuccess.hidden = false;
    contactForm.reset();
    showToast("Inquiry submitted successfully!");
    contactSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  /* ------------------------------------------------------------------------
     14. INITIAL RENDER
  ------------------------------------------------------------------------ */
  setSearchTab("buy");
  renderProperties();
})();

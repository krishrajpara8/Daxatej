/**
 * Daxatej Global - Administration Portal Engine
 * Full Commercial Catalog & Lead Management Engine
 * Headquarters: Rajkot, Gujarat (PIN: 360410), India
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. DEFAULT DATA & STORAGE KEYS
  // =========================================================================
  const STORAGE_KEYS = {
    PRODUCTS: 'daxatej_products',
    INQUIRIES: 'daxatej_inquiries',
    CONFIG: 'daxatej_config',
    AUTH: 'daxatej_admin_auth',
    PASSWORD: 'daxatej_admin_pwd'
  };

  const DEFAULT_PRODUCTS = [
    {
      id: 'ssg',
      name: 'Sodium Starch Glycolate',
      latinOrAlt: 'Sodium Carboxymethyl Starch (Type A & B)',
      category: 'pharma',
      casOrHs: 'CAS: 9063-38-1',
      grade: 'USP-NF / BP / EP / IP',
      application: 'Superdisintegrant for Tablets & Hard Capsules',
      packaging: '25 kg Net Fiber Drums with Double Polyethylene Liners',
      image: 'images/pharma_excipients_powder.jpg',
      synopsis: 'Premier pharmaceutical superdisintegrant that absorbs water swiftly, expanding up to 300 times its dry volume to promote rapid drug dissolution without creating a viscous gel barrier.',
      specifications: [
        { label: 'Appearance', value: 'White or almost white, free-flowing powder' },
        { label: 'pH (2% w/v suspension)', value: '5.5 – 7.5 (Type A) / 3.0 – 5.0 (Type B)' },
        { label: 'Loss on Drying', value: 'NMT 10.0% (at 130°C for 90 min)' },
        { label: 'Sodium Chloride', value: 'NMT 7.0%' },
        { label: 'Sodium Glycolate', value: 'NMT 2.0%' },
        { label: 'Heavy Metals (as Pb)', value: 'NMT 20 ppm' },
        { label: 'Settling Volume', value: 'NLT 7.0 mL' }
      ]
    },
    {
      id: 'colloidal-silica',
      name: 'Colloidal Silica Aqueous Sol',
      latinOrAlt: 'Colloidal Silica Liquid Dispersions / Amorphous Silica Sol',
      category: 'pharma',
      casOrHs: 'CAS: 7631-86-9 / HS: 281122',
      grade: '(NS6)15, (NS7)15, (NS8)20, (NS8)30, (NS815)30, (NS15)30, (NS15)30LA, (NS14)40, (NS20)40, (NS20)40 LA',
      application: 'Binder, CMP Wafer Polishing, Refractory, Concrete Densifier, Adhesion & Anti-Blocking',
      packaging: '25 kg Carboys / 250 kg Drums / 1000 kg IBC / ISO Tank',
      image: 'images/colloidal_silica_glidant.jpg',
      synopsis: 'High-purity aqueous colloidal silica sols consisting of nanometer-sized amorphous silica particles uniformly suspended in liquid. Exceptional inorganic binder, adhesion promoter, flocculant, and CMP polishing agent available in 10 standard grades across 15% to 40.5% solids.',
      specifications: [
        { label: 'Chemical Formula', value: 'SiO₂ (Nanometer Amorphous Silica Sol in Water)' },
        { label: 'Silica as SiO₂ Solids', value: '15.0% to 40.5% (Grades 15%, 20%, 30%, 40%)' },
        { label: 'Nano Particle Size', value: '6 nm to 20 nm (Tailored morphology)' },
        { label: 'pH Range (at 20°C)', value: '9.50 to 10.50 (Alkaline stabilization)' },
        { label: 'Specific Gravity (at 20°C)', value: '1.08 to 1.29 g/cm³' },
        { label: 'Viscosity (B4 Cup at 30°C)', value: '11 to 15 seconds' },
        { label: 'Specific Surface Area', value: '140 to 450 m²/g min.' },
        { label: 'Stabilizing Counter Ions', value: 'Sodium (Na⁺), Potassium (K⁺), Ammonium (NH₄⁺ Low Alkali)' },
        { label: 'Low Alkali (LA) Series', value: '(NS15)30LA & (NS20)40 LA (Na₂O < 0.10% – 0.15% for CMP & Electronics)' },
        { label: 'Available Grades (10 Sol Grades)', value: '(NS6)15, (NS7)15, (NS8)20, (NS8)30, (NS815)30, (NS15)30, (NS15)30LA, (NS14)40, (NS20)40, (NS20)40 LA' },
        { label: 'Storage & Handling', value: 'Store in dark HDPE / coated steel closed tanks at 5°C to 35°C (Prevent freezing)' }
      ]
    },
    {
      id: 'mcc',
      name: 'Microcrystalline Cellulose (MCC)',
      latinOrAlt: 'Cellulose Gel (PH 101, PH 102, PH 112)',
      category: 'pharma',
      casOrHs: 'CAS: 9004-34-6',
      grade: 'USP-NF / BP / EP / IP',
      application: 'Direct Compression Binder, Diluent & Disintegrant',
      packaging: '20 kg / 25 kg Multi-ply Kraft Paper Bags with PE Liner',
      image: 'images/pharma_excipients_powder.jpg',
      synopsis: 'Purified, partially depolymerized alpha-cellulose providing outstanding binding capacity and compressibility in direct compression tablet formulations.',
      specifications: [
        { label: 'Identification', value: 'Passes Tests A and B' },
        { label: 'pH (aqueous supernatant)', value: '5.0 to 7.5' },
        { label: 'Loss on Drying', value: 'NMT 7.0% (PH 101/102) / NMT 1.5% (PH 112)' },
        { label: 'Bulk Density', value: '0.28 to 0.34 g/cm³' },
        { label: 'Ether-Soluble Substances', value: 'NMT 0.05%' },
        { label: 'Water-Soluble Substances', value: 'NMT 0.25%' }
      ]
    },
    {
      id: 'croscarmellose',
      name: 'Croscarmellous Sodium',
      latinOrAlt: 'Croscarmellose Sodium / Cross-linked Na CMC',
      category: 'pharma',
      casOrHs: 'CAS: 74811-65-7',
      grade: 'USP-NF / BP / EP / IP',
      application: 'Fast-Acting Tablet & Capsule Superdisintegrant',
      packaging: '25 kg Net Fiber Drums with Moisture-Proof LDPE Bag',
      image: 'images/pharma_excipients_powder.jpg',
      synopsis: 'Internally cross-linked sodium carboxymethylcellulose that delivers rapid wicking and capillary fluid uptake, ensuring prompt tablet breakdown even at modest 1% to 3% concentration levels.',
      specifications: [
        { label: 'Degree of Substitution', value: '0.60 to 0.85' },
        { label: 'pH (1% dispersion)', value: '5.0 to 7.0' },
        { label: 'Loss on Drying', value: 'NMT 10.0%' },
        { label: 'Sodium Chloride Content', value: 'NMT 0.5%' },
        { label: 'Settling Volume', value: '10.0 to 17.0 mL' }
      ]
    },
    {
      id: 'ready-mix-coating',
      name: 'Ready Mix. Tablet Coating Polymers',
      latinOrAlt: 'Complete Film Coating Systems (Moisture Barrier / Enteric / Immediate Release)',
      category: 'pharma',
      casOrHs: 'HS Code: 39123900',
      grade: 'USP-NF / BP / EP / IP Compliant',
      application: 'Pre-formulated Film Coating for Tablets, Pellets & Caplets',
      packaging: '20 kg / 25 kg Triple-Laminated Moisture-Proof Bags in Fiber Drums',
      image: 'images/ready_mix_coating_polymers.jpg',
      synopsis: 'State-of-the-art pre-blended dry ready-mix coating formulations combining film-forming polymers, plasticizers, anti-tacking glidants, and stable pigments. Reconstitutes in water within 45 minutes for high-speed spray application with zero logo bridging or edge chipping.',
      specifications: [
        { label: 'Coating System Type', value: 'Immediate Release, Moisture Barrier, Enteric & Flavored' },
        { label: 'Reconstitution Time', value: '35 – 45 minutes in purified water' },
        { label: 'Suspension Solids Content', value: '11% to 20% (w/w) operational solids' },
        { label: 'Film Tensile Strength', value: '> 8.5 MPa (High mechanical protection)' },
        { label: 'Color Uniformity (ΔE)', value: '< 0.8 across continuous production batches' },
        { label: 'Heavy Metals (as Pb)', value: 'NMT 20 ppm' },
        { label: 'Microbial Limits', value: 'TAMC < 1000 CFU/g, TYMC < 100 CFU/g, E. Coli Absent' }
      ]
    },
    {
      id: 'l-100',
      name: 'L-100',
      latinOrAlt: 'Methacrylic Acid Copolymer Type A (1:1)',
      category: 'pharma',
      casOrHs: 'CAS: 25086-15-1',
      grade: 'USP-NF (Type A) / Ph. Eur. (1:1) / IP',
      application: 'Enteric Film Coating Soluble at pH ≥ 6.0 (Mid-to-Lower Intestinal Release)',
      packaging: '10 kg / 20 kg Hermetic Fiber Drums with Double PE Liners',
      image: 'images/methacrylic_coating_polymers.jpg',
      synopsis: 'Solid high-purity anionic enteric copolymer of methacrylic acid and methyl methacrylate (1:1 ratio). Insoluble in gastric fluid; dissolves at pH 6.0 and above to target drug release precisely to the jejunum and ileum.',
      specifications: [
        { label: 'Chemical Name', value: 'Poly(methacrylic acid-co-methyl methacrylate) 1:1' },
        { label: 'Dissolution pH Threshold', value: 'Soluble at pH ≥ 6.0 (Mid-to-lower bowel release)' },
        { label: 'Assay (Methacrylic Acid)', value: '46.0% to 50.6% on dried substance' },
        { label: 'Physical Form', value: 'White free-flowing fine powder' },
        { label: 'Loss on Drying', value: 'NMT 5.0% (at 110°C for 6 hours)' },
        { label: 'Residue on Ignition', value: 'NMT 0.1%' },
        { label: 'Heavy Metals (as Pb)', value: 'NMT 20 ppm' },
        { label: 'Apparent Viscosity', value: '50 to 200 mPa·s' }
      ]
    },
    {
      id: 'l-100-55',
      name: 'L-100-55',
      latinOrAlt: 'Methacrylic Acid Copolymer Type C (1:1) Powder',
      category: 'pharma',
      casOrHs: 'CAS: 25212-88-8',
      grade: 'USP-NF (Type C) / Ph. Eur. (Type A) / IP',
      application: 'Enteric Film Coating Soluble at pH ≥ 5.5 (Duodenal & Upper Bowel Release)',
      packaging: '10 kg / 20 kg Moisture-Proof Fiber Drums with PE Liners',
      image: 'images/methacrylic_coating_polymers.jpg',
      synopsis: 'Redispersible dry powder form of methacrylic acid - ethyl acrylate copolymer (1:1). Dissolves rapidly at pH 5.5 and above in the duodenum. Delivers reliable gastro-resistance, acid protection, and ambient moisture shielding.',
      specifications: [
        { label: 'Chemical Name', value: 'Poly(methacrylic acid-co-ethyl acrylate) 1:1' },
        { label: 'Dissolution pH Threshold', value: 'Soluble at pH ≥ 5.5 (Duodenal targeted release)' },
        { label: 'Assay (Methacrylic Acid)', value: '46.0% to 50.6% on dried substance' },
        { label: 'Physical Form', value: 'White fine powder with faint characteristic odor' },
        { label: 'Loss on Drying', value: 'NMT 5.0% (at 105°C for 2 hours)' },
        { label: 'Residue on Ignition', value: 'NMT 0.1%' },
        { label: 'Heavy Metals (as Pb)', value: 'NMT 20 ppm' },
        { label: 'Redispersibility', value: 'Easily forms stable aqueous dispersion with plasticizers' }
      ]
    },
    {
      id: 'l30-d',
      name: 'L30 D',
      latinOrAlt: 'Methacrylic Acid Copolymer 30% Aqueous Dispersion (L 30 D-55)',
      category: 'pharma',
      casOrHs: 'CAS: 25212-88-8',
      grade: 'USP-NF (Type C Dispersion) / Ph. Eur. / IP',
      application: '100% Aqueous Enteric Coating Dispersion Soluble at pH ≥ 5.5',
      packaging: '25 kg HDPE Carboys / 200 kg Drums / 1000 kg IBC Containers',
      image: 'images/methacrylic_coating_polymers.jpg',
      synopsis: 'Ready-to-use 30% aqueous colloidal dispersion of methacrylic acid - ethyl acrylate copolymer (1:1). Eliminates flammable organic solvents, simplifies pan coating operations, and delivers reliable enteric protection soluble at pH ≥ 5.5.',
      specifications: [
        { label: 'Dry Polymer Solids Content', value: '28.5% to 31.5% (w/w)' },
        { label: 'Dissolution pH Threshold', value: 'Soluble at pH ≥ 5.5' },
        { label: 'Apparent Viscosity', value: 'NMT 15 mPa·s (at 20°C)' },
        { label: 'pH Value', value: '2.0 to 3.0' },
        { label: 'Coagulum Content', value: 'NMT 1000 mg / kg' },
        { label: 'Heavy Metals (as Pb)', value: 'NMT 20 ppm' },
        { label: 'Eco-Advantage', value: '100% Aqueous, Zero VOC, non-flammable processing' }
      ]
    },
    {
      id: 'magnesium-stearate',
      name: 'Magnesium Stearate',
      latinOrAlt: 'Octadecanoic Acid Magnesium Salt (Vegetable Origin)',
      category: 'pharma',
      casOrHs: 'CAS: 557-04-0',
      grade: 'USP-NF / BP / EP / IP (BSE/TSE-Free)',
      application: 'Boundary Lubricant & Anti-Adherent in Tableting',
      packaging: '20 kg / 25 kg Poly-lined Kraft Sacks',
      image: 'images/pharma_excipients_powder.jpg',
      synopsis: 'Fine, impalpable vegetable-derived magnesium stearate that prevents formulation sticking to die walls and punches during rotary tablet compression, offering uniform mold release.',
      specifications: [
        { label: 'Stearic Acid in Fatty Acids', value: 'NLT 40.0%' },
        { label: 'Stearic + Palmitic Content', value: 'NLT 90.0%' },
        { label: 'Magnesium Content', value: '4.0% to 5.0%' },
        { label: 'Loss on Drying', value: 'NMT 6.0%' },
        { label: 'Specific Surface Area', value: '2.5 to 4.5 m²/g' }
      ]
    },
    {
      id: 'industrial-chemicals',
      name: 'Specialty Industrial Chemicals',
      latinOrAlt: 'Caustic Soda Flakes, Purified Talc, Citric Acid Monohydrate',
      category: 'chemical',
      casOrHs: 'Multiple CAS Assigned',
      grade: 'Technical & Commercial Pure Grades',
      application: 'Textile Processing, Water Clarification, Detergents & Synthesis',
      packaging: '25 kg / 50 kg HDPE Bags / 200L Steel Drums / ISO Tank',
      image: 'images/industrial_chemicals_drums.jpg',
      synopsis: 'Strategic sourcing and containerized shipment of Gujarat chemical manufacturing products, packaged with batch-tested Certificates of Analysis and complete MSDS/GHS documentation.',
      specifications: [
        { label: 'Origin', value: 'Certified Gujarat Chemical Belts' },
        { label: 'Documentation', value: 'COA, Technical Data Sheet, MSDS' },
        { label: 'Shipping Mode', value: 'FCL 20ft / 40ft Sea Freight via Mundra' },
        { label: 'Quality Verification', value: 'Batch tested against international ISO parameters' }
      ]
    }
  ];

  const DEFAULT_CONFIG = {
    whatsappNumber: '917048632009',
    tradeEmail: 'daxatej.global@gmail.com',
    supabaseUrl: 'https://bxfayedljmftaddgpqfe.supabase.co',
    supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ4ZmF5ZWRsam1mdGFkZGdwcWZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE3NDEzMzEsImV4cCI6MjEwNzMxNzMzMX0.3rLzXwDiXPaFkdq3aSnXLemrvT_Fn9SF5LGkmY8mSdM',
    emailjsPublicKey: 'j4pvX0MgYrFH0nrS6',
    emailjsServiceId: 'service_7pxpfw6',
    emailjsCustomerTemplateId: 'template_6nrtr08',
    emailjsAdminTemplateId: ''
  };

  const DEFAULT_PASSWORD = 'admin@daxatej2026';

  // =========================================================================
  // 2. STATE MANAGEMENT & STORAGE UTILS
  // =========================================================================
  function getStoredProducts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Strictly purge any legacy spice data if cached
          let cleaned = parsed.filter(p => p.category !== 'spices' && !['cumin-seeds', 'coriander-seeds', 'turmeric', 'red-chilli'].includes(p.id));

          // Ensure colloidal-silica contains the rich 10-grade aqueous sol specifications
          const silicaItem = cleaned.find(p => p.id === 'colloidal-silica');
          const defaultSilica = DEFAULT_PRODUCTS.find(p => p.id === 'colloidal-silica');
          if (silicaItem && defaultSilica && (!silicaItem.grade || !silicaItem.grade.includes('(NS6)15'))) {
            Object.assign(silicaItem, defaultSilica);
            localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(cleaned));
          } else if (cleaned.length !== parsed.length) {
            localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(cleaned));
          }
          return cleaned;
        }
      }
    } catch (e) {}
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS;
  }

  function saveStoredProducts(products) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }

  function getStoredInquiries() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return [];
  }

  function saveStoredInquiries(inquiries) {
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
  }

  function getStoredConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CONFIG);
      if (raw) {
        return Object.assign({}, DEFAULT_CONFIG, JSON.parse(raw));
      }
    } catch (e) {}
    return DEFAULT_CONFIG;
  }

  function saveStoredConfig(config) {
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config));
  }

  function getStoredPassword() {
    return localStorage.getItem(STORAGE_KEYS.PASSWORD) || DEFAULT_PASSWORD;
  }

  function saveStoredPassword(newPwd) {
    localStorage.setItem(STORAGE_KEYS.PASSWORD, newPwd);
  }

  // Active UI filters
  let currentActiveTab = 'dashboard';
  let productFilterCategory = 'all';
  let productSearchTerm = '';
  let inquiryFilterStatus = 'all';
  let inquirySearchTerm = '';
  let editingProductId = null;

  // =========================================================================
  // 3. AUTHENTICATION CONTROLLER
  // =========================================================================
  function isAuthenticated() {
    return sessionStorage.getItem(STORAGE_KEYS.AUTH) === 'true' ||
           localStorage.getItem(STORAGE_KEYS.AUTH) === 'true';
  }

  function setAuthenticated(remember) {
    if (remember) {
      localStorage.setItem(STORAGE_KEYS.AUTH, 'true');
    } else {
      sessionStorage.setItem(STORAGE_KEYS.AUTH, 'true');
    }
  }

  function clearAuthentication() {
    sessionStorage.removeItem(STORAGE_KEYS.AUTH);
    localStorage.removeItem(STORAGE_KEYS.AUTH);
  }

  function checkAuthAndRender() {
    const authOverlay = document.getElementById('authOverlay');
    if (!isAuthenticated()) {
      if (authOverlay) authOverlay.style.display = 'flex';
      return false;
    } else {
      if (authOverlay) authOverlay.style.display = 'none';
      return true;
    }
  }

  // =========================================================================
  // 4. TOAST NOTIFICATIONS
  // =========================================================================
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('adminToast');
    const toastText = document.getElementById('adminToastText');
    if (!toast || !toastText) return;

    toastText.textContent = message;
    toast.classList.add('active');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('active');
    }, 3200);
  }

  // =========================================================================
  // 5. VIEW NAVIGATION CONTROLLER
  // =========================================================================
  const viewTitles = {
    'dashboard': { title: 'Executive Overview', sub: 'Consolidated commercial metrics & active trade desk activity' },
    'products': { title: 'Products Catalog', sub: 'Manage export excipients and industrial chemicals' },
    'add-product': { title: 'Product Form', sub: 'Add or modify product specifications and monograph limits' },
    'inquiries': { title: 'Inquiries & RFQ Leads', sub: 'Track customer requests, quotes, and dispatch communications' },
    'settings': { title: 'System Configuration', sub: 'Contact coordinates, Supabase, EmailJS, and data backup' }
  };

  function switchTab(targetTab) {
    currentActiveTab = targetTab;

    // Update active class on links
    document.querySelectorAll('.sidebar-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('data-tab') === targetTab);
    });

    // Update active view
    document.querySelectorAll('.admin-view').forEach(view => {
      view.classList.toggle('active', view.id === `view-${targetTab}`);
    });

    // Update page title & subtitle in header
    const info = viewTitles[targetTab] || { title: 'Admin Console', sub: '' };
    const titleEl = document.getElementById('topbarTitle');
    const subEl = document.getElementById('topbarSub');
    if (titleEl) titleEl.textContent = info.title;
    if (subEl) subEl.textContent = info.sub;

    // Close mobile sidebar if open
    closeMobileSidebar();

    // Re-render specific tab contents
    if (targetTab === 'dashboard') renderDashboard();
    if (targetTab === 'products') renderProductsTable();
    if (targetTab === 'inquiries') renderInquiriesTable();
    if (targetTab === 'settings') populateSettingsForm();
    if (targetTab === 'add-product' && !editingProductId) {
      resetProductForm();
    }
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById('adminSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('active');
  }

  function toggleMobileSidebar() {
    const sidebar = document.getElementById('adminSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar) sidebar.classList.toggle('open');
    if (backdrop) backdrop.classList.toggle('active');
  }

  // =========================================================================
  // 6. DASHBOARD RENDERING
  // =========================================================================
  function renderDashboard() {
    const products = getStoredProducts();
    const inquiries = getStoredInquiries();

    // Counts
    const totalProds = products.length;
    const pharmaProds = products.filter(p => p.category === 'pharma').length;
    const chemProds = products.filter(p => p.category === 'chemical').length;
    const totalInq = inquiries.length;
    const newInq = inquiries.filter(i => i.status === 'new').length;

    // Metric DOM Elements
    const metricTotalProd = document.getElementById('metricTotalProd');
    const metricPharma = document.getElementById('metricPharma');
    const metricChemical = document.getElementById('metricChemical');
    const metricTotalInq = document.getElementById('metricTotalInq');
    const metricNewInqBadge = document.getElementById('metricNewInqBadge');
    const sidebarInquiryBadge = document.getElementById('sidebarInquiryBadge');

    if (metricTotalProd) metricTotalProd.textContent = totalProds;
    if (metricPharma) metricPharma.textContent = pharmaProds;
    if (metricChemical) metricChemical.textContent = chemProds;
    if (metricTotalInq) metricTotalInq.textContent = totalInq;
    if (metricNewInqBadge) metricNewInqBadge.textContent = `${newInq} New Unread`;

    // Sidebar badge
    if (sidebarInquiryBadge) {
      sidebarInquiryBadge.textContent = newInq;
      sidebarInquiryBadge.style.display = newInq > 0 ? 'inline-block' : 'none';
    }

    // Render Recent Inquiries list
    const recentInquiriesList = document.getElementById('dashboardRecentInquiries');
    if (recentInquiriesList) {
      const recent = inquiries.slice(0, 5);
      if (recent.length === 0) {
        recentInquiriesList.innerHTML = `
          <div style="text-align: center; padding: 24px; color: var(--admin-text-muted);">
            <p>No trade inquiries recorded yet.</p>
            <button type="button" class="btn btn-outline btn-sm" id="btnSeedSampleInquiry" style="margin-top: 10px;">
              Create Test Inquiry
            </button>
          </div>
        `;
        const seedBtn = document.getElementById('btnSeedSampleInquiry');
        if (seedBtn) seedBtn.addEventListener('click', addSampleInquiry);
      } else {
        recentInquiriesList.innerHTML = recent.map(inq => {
          const dateStr = inq.date ? new Date(inq.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : 'Recent';
          const waHref = inq.phone ? `https://wa.me/${inq.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${inq.buyerName}, regarding your inquiry for ${inq.product} with Daxatej Global...`)}` : '#';
          return `
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid var(--admin-border); gap: 10px;">
              <div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <strong style="font-size: 0.9rem;">${inq.buyerName}</strong>
                  <span class="status-badge ${inq.status || 'new'}">${inq.status || 'New'}</span>
                </div>
                <div style="font-size: 0.78rem; color: var(--admin-text-muted); margin-top: 2px;">
                  ${inq.company ? inq.company + ' &bull; ' : ''}${inq.product} (${inq.quantity || 'Consignment'}) &bull; ${dateStr}
                </div>
              </div>
              <div style="display: flex; gap: 6px;">
                ${inq.phone ? `
                  <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm btn-icon-only" title="Reply on WhatsApp">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 14px; height: 14px;"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                  </a>
                ` : ''}
                <button type="button" class="btn btn-outline btn-sm btn-view-inquiry" data-id="${inq.id}">
                  Details
                </button>
              </div>
            </div>
          `;
        }).join('');

        recentInquiriesList.querySelectorAll('.btn-view-inquiry').forEach(btn => {
          btn.addEventListener('click', (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            openInquiryModal(id);
          });
        });
      }
    }

    // Render Quick Product Catalog Overview
    const quickProdList = document.getElementById('dashboardProductList');
    if (quickProdList) {
      quickProdList.innerHTML = products.slice(0, 5).map(prod => `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--admin-border);">
          <div style="display: flex; align-items: center; gap: 10px;">
            <img src="${prod.image || 'images/pharma_excipients_powder.jpg'}" alt="${prod.name}" style="width: 38px; height: 38px; border-radius: var(--radius-sm); object-fit: cover;">
            <div>
              <strong style="font-size: 0.88rem; display: block;">${prod.name}</strong>
              <span style="font-size: 0.74rem; color: var(--admin-text-muted);">${prod.grade || 'Export Standard'} &bull; ${prod.casOrHs || ''}</span>
            </div>
          </div>
          <button type="button" class="btn btn-outline btn-sm btn-edit-quick-prod" data-id="${prod.id}">
            Edit
          </button>
        </div>
      `).join('');

      quickProdList.querySelectorAll('.btn-edit-quick-prod').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = e.currentTarget.getAttribute('data-id');
          openEditProduct(id);
        });
      });
    }
  }

  // =========================================================================
  // 7. PRODUCT CATALOG CONTROLLER (CRUD)
  // =========================================================================
  function renderProductsTable() {
    const tableBody = document.getElementById('productsTableBody');
    if (!tableBody) return;

    const products = getStoredProducts();
    const query = productSearchTerm.toLowerCase().trim();

    const filtered = products.filter(prod => {
      const matchesCategory = (productFilterCategory === 'all') || (prod.category === productFilterCategory);
      const searchBlob = `${prod.name} ${prod.latinOrAlt} ${prod.casOrHs} ${prod.grade} ${prod.application}`.toLowerCase();
      const matchesSearch = !query || searchBlob.includes(query);
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: 40px; color: var(--admin-text-muted);">
            No products match the filter criteria.
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filtered.map(item => {
      const categoryLabel = item.category === 'pharma' ? 'Pharma Excipient' : (item.category === 'chemical' ? 'Specialty Chemical' : item.category);
      const categoryClass = item.category === 'chemical' ? 'chemical' : '';

      return `
        <tr data-id="${item.id}">
          <td>
            <div class="table-product-cell">
              <img src="${item.image || 'images/pharma_excipients_powder.jpg'}" alt="${item.name}" class="table-product-img">
              <div>
                <span class="table-product-title">${item.name}</span>
                <span class="table-product-sub">${item.latinOrAlt || ''}</span>
              </div>
            </div>
          </td>
          <td>
            <span class="category-tag ${categoryClass}">${categoryLabel}</span>
          </td>
          <td>
            <span style="font-family: var(--font-mono); font-size: 0.8rem;">${item.casOrHs || 'N/A'}</span>
          </td>
          <td>${item.grade || 'Standard'}</td>
          <td>${item.packaging || 'Standard Packaging'}</td>
          <td>
            <div class="action-btn-group">
              <button type="button" class="btn btn-outline btn-sm btn-spec-prod" data-id="${item.id}" title="View Full Monograph Sheet">
                Specs
              </button>
              <button type="button" class="btn btn-primary btn-sm btn-edit-prod" data-id="${item.id}" title="Edit Product">
                Edit
              </button>
              <button type="button" class="btn btn-outline btn-sm btn-del-prod" data-id="${item.id}" title="Delete Product" style="color: #DC2626;">
                Delete
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    // Attach listeners
    tableBody.querySelectorAll('.btn-spec-prod').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        openProductSpecsModal(id);
      });
    });

    tableBody.querySelectorAll('.btn-edit-prod').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        openEditProduct(id);
      });
    });

    tableBody.querySelectorAll('.btn-del-prod').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        deleteProduct(id);
      });
    });
  }

  function openProductSpecsModal(productId) {
    const products = getStoredProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('specPreviewModal');
    const modalTitle = document.getElementById('specPreviewTitle');
    const modalContent = document.getElementById('specPreviewContent');
    if (!modal || !modalContent) return;

    modalTitle.textContent = `${product.name} — Technical Monograph`;

    let specRowsHtml = '';
    if (product.specifications && product.specifications.length > 0) {
      specRowsHtml = product.specifications.map(s => `
        <tr>
          <td style="font-weight: 600; width: 45%;">${s.label}</td>
          <td>${s.value}</td>
        </tr>
      `).join('');
    } else {
      specRowsHtml = `<tr><td colspan="2" style="text-align: center; color: var(--admin-text-muted);">No analytical parameters specified.</td></tr>`;
    }

    modalContent.innerHTML = `
      <div style="margin-bottom: 16px;">
        <span class="category-tag ${product.category === 'chemical' ? 'chemical' : ''}" style="margin-bottom: 6px;">${product.category.toUpperCase()}</span>
        <h4 style="font-size: 1.15rem; font-weight: 700;">${product.name}</h4>
        <p style="font-size: 0.85rem; font-style: italic; color: var(--admin-text-muted);">${product.latinOrAlt || ''}</p>
        <p style="font-size: 0.885rem; margin-top: 8px; line-height: 1.5;">${product.synopsis || ''}</p>
      </div>

      <div style="background-color: #F9F8F5; padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--admin-border); margin-bottom: 16px; font-size: 0.825rem; display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;">
        <div><strong>Standard:</strong> ${product.grade || 'N/A'}</div>
        <div><strong>CAS / HS:</strong> ${product.casOrHs || 'N/A'}</div>
        <div><strong>Packaging:</strong> ${product.packaging || 'N/A'}</div>
        <div><strong>Application:</strong> ${product.application || 'N/A'}</div>
      </div>

      <h5 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 8px;">Laboratory Analytical Limits</h5>
      <table class="admin-table">
        <thead>
          <tr>
            <th>Physicochemical Parameter</th>
            <th>Standard Specification Limit</th>
          </tr>
        </thead>
        <tbody>
          ${specRowsHtml}
        </tbody>
      </table>
    `;

    modal.classList.add('active');
  }

  function deleteProduct(productId) {
    const products = getStoredProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (confirm(`Are you sure you want to remove "${product.name}" from the product catalog? This change will immediately update the live website.`)) {
      const updated = products.filter(p => p.id !== productId);
      saveStoredProducts(updated);
      showToast(`Product "${product.name}" deleted.`);
      renderProductsTable();
      renderDashboard();
    }
  }

  // =========================================================================
  // 8. ADD & EDIT PRODUCT FORM
  // =========================================================================
  function resetProductForm() {
    editingProductId = null;
    document.getElementById('formProductHeading').textContent = 'Add New Export Product';
    document.getElementById('productForm').reset();
    document.getElementById('prodId').value = '';

    // Clear spec rows and add 2 default blank rows
    const container = document.getElementById('specRowsContainer');
    if (container) {
      container.innerHTML = '';
      addSpecRow('Appearance', 'White or off-white free-flowing powder');
      addSpecRow('Assay / Purity', 'Min 99.0%');
    }
  }

  function openEditProduct(productId) {
    const products = getStoredProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    editingProductId = productId;
    switchTab('add-product');

    document.getElementById('formProductHeading').textContent = `Edit Product: ${product.name}`;
    document.getElementById('prodId').value = product.id;
    document.getElementById('prodName').value = product.name;
    document.getElementById('prodLatin').value = product.latinOrAlt || '';
    document.getElementById('prodCategory').value = product.category || 'pharma';
    document.getElementById('prodCas').value = product.casOrHs || '';
    document.getElementById('prodGrade').value = product.grade || '';
    document.getElementById('prodApplication').value = product.application || '';
    document.getElementById('prodPackaging').value = product.packaging || '';
    document.getElementById('prodImage').value = product.image || 'images/pharma_excipients_powder.jpg';
    document.getElementById('prodSynopsis').value = product.synopsis || '';

    // Rebuild spec rows
    const container = document.getElementById('specRowsContainer');
    if (container) {
      container.innerHTML = '';
      if (product.specifications && product.specifications.length > 0) {
        product.specifications.forEach(s => addSpecRow(s.label, s.value));
      } else {
        addSpecRow('', '');
      }
    }
  }

  function addSpecRow(label = '', value = '') {
    const container = document.getElementById('specRowsContainer');
    if (!container) return;

    const row = document.createElement('div');
    row.className = 'spec-builder-row';
    row.innerHTML = `
      <input type="text" class="form-control spec-label-input" placeholder="Parameter (e.g. pH, Loss on Drying)" value="${label}">
      <input type="text" class="form-control spec-value-input" placeholder="Specification (e.g. 5.5 to 7.5, NMT 10%)" value="${value}">
      <button type="button" class="btn btn-outline btn-icon-only remove-spec-row-btn" title="Remove Row" style="color: #DC2626;">
        &times;
      </button>
    `;

    row.querySelector('.remove-spec-row-btn').addEventListener('click', () => {
      row.remove();
    });

    container.appendChild(row);
  }

  function handleSaveProduct(e) {
    e.preventDefault();

    const name = document.getElementById('prodName').value.trim();
    if (!name) {
      alert('Please enter a Product Name.');
      document.getElementById('prodName').focus();
      return;
    }

    const id = document.getElementById('prodId').value.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const latinOrAlt = document.getElementById('prodLatin').value.trim();
    const category = document.getElementById('prodCategory').value;
    const casOrHs = document.getElementById('prodCas').value.trim();
    const grade = document.getElementById('prodGrade').value.trim();
    const application = document.getElementById('prodApplication').value.trim();
    const packaging = document.getElementById('prodPackaging').value.trim();
    const image = document.getElementById('prodImage').value.trim() || 'images/pharma_excipients_powder.jpg';
    const synopsis = document.getElementById('prodSynopsis').value.trim();

    // Collect specification parameters
    const specifications = [];
    document.querySelectorAll('#specRowsContainer .spec-builder-row').forEach(row => {
      const lbl = row.querySelector('.spec-label-input').value.trim();
      const val = row.querySelector('.spec-value-input').value.trim();
      if (lbl || val) {
        specifications.push({ label: lbl, value: val });
      }
    });

    const newProd = {
      id,
      name,
      latinOrAlt,
      category,
      casOrHs,
      grade,
      application,
      packaging,
      image,
      synopsis,
      specifications
    };

    const products = getStoredProducts();
    if (editingProductId) {
      const idx = products.findIndex(p => p.id === editingProductId);
      if (idx !== -1) {
        products[idx] = newProd;
        showToast(`Product "${name}" updated successfully.`);
      }
    } else {
      // Check for duplicate id
      const existingIdx = products.findIndex(p => p.id === id);
      if (existingIdx !== -1) {
        newProd.id = id + '-' + Math.floor(Math.random() * 1000);
      }
      products.push(newProd);
      showToast(`New product "${name}" added to catalog.`);
    }

    saveStoredProducts(products);
    switchTab('products');
  }

  // =========================================================================
  // 9. LEADS & INQUIRIES MANAGEMENT
  // =========================================================================
  function renderInquiriesTable() {
    const tableBody = document.getElementById('inquiriesTableBody');
    if (!tableBody) return;

    const inquiries = getStoredInquiries();
    const query = inquirySearchTerm.toLowerCase().trim();

    const filtered = inquiries.filter(inq => {
      const matchesStatus = (inquiryFilterStatus === 'all') || (inq.status === inquiryFilterStatus);
      const searchBlob = `${inq.buyerName} ${inq.company} ${inq.email} ${inq.phone} ${inq.product} ${inq.destination} ${inq.notes}`.toLowerCase();
      const matchesSearch = !query || searchBlob.includes(query);
      return matchesStatus && matchesSearch;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 40px; color: var(--admin-text-muted);">
            No trade inquiries found matching the selected criteria.
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filtered.map(inq => {
      const dateStr = inq.date ? new Date(inq.date).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'N/A';
      const cleanPhone = inq.phone ? inq.phone.replace(/[^0-9]/g, '') : '';
      const waUrl = cleanPhone ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hello ${inq.buyerName}, thank you for contacting Daxatej Global regarding your export inquiry for ${inq.product}. We are preparing your quotation.`)}` : '';
      const mailtoUrl = inq.email ? `mailto:${inq.email}?subject=${encodeURIComponent(`Commercial Quotation: ${inq.product} - Daxatej Global`)}` : '';

      return `
        <tr data-id="${inq.id}">
          <td style="font-size: 0.78rem; color: var(--admin-text-muted); white-space: nowrap;">
            ${dateStr}
          </td>
          <td>
            <strong style="color: var(--admin-text-main); font-size: 0.885rem;">${inq.buyerName}</strong>
            ${inq.company ? `<div style="font-size: 0.76rem; color: var(--admin-text-muted);">${inq.company}</div>` : ''}
          </td>
          <td>
            <div style="font-size: 0.82rem;">${inq.email}</div>
            ${inq.phone ? `<div style="font-size: 0.76rem; color: var(--admin-forest); font-weight: 600;">${inq.phone}</div>` : ''}
          </td>
          <td>
            <strong>${inq.product}</strong>
            <div style="font-size: 0.75rem; color: var(--admin-text-muted);">${inq.quantity || 'Consignment trial'} &bull; ${inq.incoterm || 'FOB'}</div>
          </td>
          <td>
            <span style="font-size: 0.8rem;">${inq.destination || 'Not specified'}</span>
          </td>
          <td>
            <select class="form-control inq-status-select" data-id="${inq.id}" style="padding: 4px 8px; font-size: 0.78rem; font-weight: 700; border-radius: 999px;">
              <option value="new" ${inq.status === 'new' ? 'selected' : ''}>NEW</option>
              <option value="contacted" ${inq.status === 'contacted' ? 'selected' : ''}>CONTACTED</option>
              <option value="quoted" ${inq.status === 'quoted' ? 'selected' : ''}>QUOTED</option>
              <option value="closed" ${inq.status === 'closed' ? 'selected' : ''}>CLOSED</option>
            </select>
          </td>
          <td>
            <div class="action-btn-group">
              <button type="button" class="btn btn-outline btn-sm btn-view-inq" data-id="${inq.id}" title="View Complete RFQ Details">
                View
              </button>
              ${cleanPhone ? `
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm btn-icon-only" title="Chat on WhatsApp">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 14px; height: 14px;"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                </a>
              ` : ''}
              ${inq.email ? `
                <a href="${mailtoUrl}" class="btn btn-outline btn-sm btn-icon-only" title="Send Official Email">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 14px; height: 14px;"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </a>
              ` : ''}
              <button type="button" class="btn btn-outline btn-sm btn-del-inq" data-id="${inq.id}" title="Delete Lead" style="color: #DC2626;">
                &times;
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    // Attach listeners
    tableBody.querySelectorAll('.inq-status-select').forEach(select => {
      select.addEventListener('change', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const newStatus = e.currentTarget.value;
        updateInquiryStatus(id, newStatus);
      });
    });

    tableBody.querySelectorAll('.btn-view-inq').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        openInquiryModal(id);
      });
    });

    tableBody.querySelectorAll('.btn-del-inq').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        deleteInquiry(id);
      });
    });
  }

  function updateInquiryStatus(id, newStatus) {
    const inquiries = getStoredInquiries();
    const target = inquiries.find(i => i.id === id);
    if (target) {
      target.status = newStatus;
      saveStoredInquiries(inquiries);
      showToast(`Inquiry status updated to "${newStatus.toUpperCase()}".`);
      renderDashboard();
    }
  }

  function openInquiryModal(inquiryId) {
    const inquiries = getStoredInquiries();
    const inq = inquiries.find(i => i.id === inquiryId);
    if (!inq) return;

    const modal = document.getElementById('inquiryDetailModal');
    const modalContent = document.getElementById('inquiryDetailContent');
    if (!modal || !modalContent) return;

    const dateStr = inq.date ? new Date(inq.date).toLocaleString('en-GB') : 'N/A';
    const cleanPhone = inq.phone ? inq.phone.replace(/[^0-9]/g, '') : '';
    const waUrl = cleanPhone ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hello ${inq.buyerName}, thank you for contacting Daxatej Global regarding your export inquiry for ${inq.product}. We are pleased to provide your export quotation.`)}` : '';
    const mailtoUrl = inq.email ? `mailto:${inq.email}?subject=${encodeURIComponent(`Commercial Quotation: ${inq.product} - Daxatej Global`)}` : '';

    modalContent.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 8px;">
        <div>
          <span class="status-badge ${inq.status || 'new'}">${(inq.status || 'new').toUpperCase()}</span>
          <span style="font-size: 0.78rem; color: var(--admin-text-muted); margin-left: 8px;">Channel: ${inq.channel ? inq.channel.toUpperCase() : 'WEB'}</span>
        </div>
        <div style="font-size: 0.78rem; color: var(--admin-text-muted);">${dateStr}</div>
      </div>

      <div style="background-color: #F9F8F5; padding: 14px; border-radius: var(--radius-sm); border: 1px solid var(--admin-border); margin-bottom: 16px;">
        <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 4px;">${inq.buyerName}</h4>
        <div style="font-size: 0.85rem; color: var(--admin-text-muted);">${inq.company || 'Company Not Specified'}</div>
        <div style="margin-top: 10px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; font-size: 0.85rem;">
          <div><strong>Email:</strong> <a href="${mailtoUrl}">${inq.email}</a></div>
          <div><strong>Phone / Tel:</strong> ${inq.phone || 'N/A'}</div>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 16px; font-size: 0.85rem;">
        <div><strong>Requested Product:</strong> <br>${inq.product}</div>
        <div><strong>Target Quantity:</strong> <br>${inq.quantity || 'Trial Consignment'}</div>
        <div><strong>Preferred IncoTerm:</strong> <br>${inq.incoterm || 'FOB Mundra'}</div>
        <div><strong>Destination Port:</strong> <br>${inq.destination || 'Origin Quote'}</div>
      </div>

      <div style="background-color: #FFFFFF; border: 1px solid var(--admin-border); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 18px;">
        <strong style="font-size: 0.8rem; text-transform: uppercase; color: var(--admin-text-muted); display: block; margin-bottom: 4px;">Technical &amp; Packaging Notes:</strong>
        <p style="font-size: 0.885rem; line-height: 1.5; color: var(--admin-text-main);">${inq.notes || 'None specified.'}</p>
      </div>

      <div style="display: flex; gap: 10px; justify-content: flex-end; flex-wrap: wrap;">
        ${cleanPhone ? `
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 14px; height: 14px;"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
            Reply on WhatsApp
          </a>
        ` : ''}
        ${inq.email ? `
          <a href="${mailtoUrl}" class="btn btn-primary btn-sm">
            Reply via Email
          </a>
        ` : ''}
      </div>
    `;

    modal.classList.add('active');
  }

  function deleteInquiry(id) {
    if (confirm('Delete this inquiry record?')) {
      const inquiries = getStoredInquiries();
      const updated = inquiries.filter(i => i.id !== id);
      saveStoredInquiries(updated);
      showToast('Inquiry lead deleted.');
      renderInquiriesTable();
      renderDashboard();
    }
  }

  function exportInquiriesCSV() {
    const inquiries = getStoredInquiries();
    if (inquiries.length === 0) {
      alert('No inquiries available to export.');
      return;
    }

    const headers = ['ID', 'Date', 'Status', 'Channel', 'Buyer Name', 'Company', 'Email', 'Phone', 'Product', 'Quantity', 'Incoterm', 'Destination', 'Notes'];
    const rows = inquiries.map(i => [
      `"${i.id || ''}"`,
      `"${i.date || ''}"`,
      `"${i.status || 'new'}"`,
      `"${i.channel || ''}"`,
      `"${(i.buyerName || '').replace(/"/g, '""')}"`,
      `"${(i.company || '').replace(/"/g, '""')}"`,
      `"${i.email || ''}"`,
      `"${i.phone || ''}"`,
      `"${(i.product || '').replace(/"/g, '""')}"`,
      `"${(i.quantity || '').replace(/"/g, '""')}"`,
      `"${(i.incoterm || '').replace(/"/g, '""')}"`,
      `"${(i.destination || '').replace(/"/g, '""')}"`,
      `"${(i.notes || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `daxatej_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Leads CSV file generated and downloaded.');
  }

  function addSampleInquiry() {
    const sample = {
      id: 'inq_' + Date.now(),
      date: new Date().toISOString(),
      buyerName: 'Marcus Vance',
      company: 'AstraForm Pharma Labs Ltd',
      email: 'm.vance@astraform-pharma.co.uk',
      phone: '+44 7700 900123',
      product: 'Sodium Starch Glycolate',
      quantity: '1x 20ft FCL (15 MT)',
      incoterm: 'CIF Rotterdam Port',
      destination: 'Port of Rotterdam, Netherlands',
      notes: 'Please quote FOB Mundra & CIF Rotterdam with USP/EP Type A specifications and European pharmacopeia batch COA.',
      channel: 'email',
      status: 'new'
    };

    const inquiries = getStoredInquiries();
    inquiries.unshift(sample);
    saveStoredInquiries(inquiries);
    showToast('Sample test inquiry created.');
    renderDashboard();
    renderInquiriesTable();
  }

  // =========================================================================
  // 10. SETTINGS & SYSTEM CONTROLLER
  // =========================================================================
  function populateSettingsForm() {
    const config = getStoredConfig();
    const phoneInput = document.getElementById('cfgWhatsapp');
    const emailInput = document.getElementById('cfgEmail');
    const supUrl = document.getElementById('cfgSupabaseUrl');
    const supKey = document.getElementById('cfgSupabaseKey');
    const ejPub = document.getElementById('cfgEmailJsPub');
    const ejServ = document.getElementById('cfgEmailJsService');
    const ejCust = document.getElementById('cfgEmailJsCustTemp');

    if (phoneInput) phoneInput.value = config.whatsappNumber || '';
    if (emailInput) emailInput.value = config.tradeEmail || '';
    if (supUrl) supUrl.value = config.supabaseUrl || '';
    if (supKey) supKey.value = config.supabaseAnonKey || '';
    if (ejPub) ejPub.value = config.emailjsPublicKey || '';
    if (ejServ) ejServ.value = config.emailjsServiceId || '';
    if (ejCust) ejCust.value = config.emailjsCustomerTemplateId || '';
  }

  function handleSaveSettings(e) {
    e.preventDefault();

    const config = {
      whatsappNumber: document.getElementById('cfgWhatsapp').value.trim(),
      tradeEmail: document.getElementById('cfgEmail').value.trim(),
      supabaseUrl: document.getElementById('cfgSupabaseUrl').value.trim(),
      supabaseAnonKey: document.getElementById('cfgSupabaseKey').value.trim(),
      emailjsPublicKey: document.getElementById('cfgEmailJsPub').value.trim(),
      emailjsServiceId: document.getElementById('cfgEmailJsService').value.trim(),
      emailjsCustomerTemplateId: document.getElementById('cfgEmailJsCustTemp').value.trim()
    };

    saveStoredConfig(config);
    showToast('System configuration saved.');
  }

  function handleChangePassword(e) {
    e.preventDefault();
    const current = document.getElementById('pwdCurrent').value;
    const newPwd = document.getElementById('pwdNew').value;
    const confirmPwd = document.getElementById('pwdConfirm').value;

    const storedPwd = getStoredPassword();
    if (current !== storedPwd) {
      alert('Current password does not match.');
      return;
    }
    if (newPwd.length < 6) {
      alert('New password must be at least 6 characters long.');
      return;
    }
    if (newPwd !== confirmPwd) {
      alert('New password confirmation does not match.');
      return;
    }

    saveStoredPassword(newPwd);
    document.getElementById('pwdChangeForm').reset();
    showToast('Admin password changed successfully.');
  }

  function exportFullBackupJSON() {
    const data = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      products: getStoredProducts(),
      inquiries: getStoredInquiries(),
      config: getStoredConfig()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `daxatej_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Full system JSON backup downloaded.');
  }

  function handleImportBackup(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (evt) {
      try {
        const data = JSON.parse(evt.target.result);
        if (data.products && Array.isArray(data.products)) {
          saveStoredProducts(data.products);
        }
        if (data.inquiries && Array.isArray(data.inquiries)) {
          saveStoredInquiries(data.inquiries);
        }
        if (data.config && typeof data.config === 'object') {
          saveStoredConfig(data.config);
        }
        showToast('Backup restored successfully.');
        renderDashboard();
      } catch (err) {
        alert('Invalid backup JSON file.');
      }
    };
    reader.readAsText(file);
  }

  function resetToFactoryDefaults() {
    if (confirm('Reset entire product catalog to factory defaults? Any custom added products will be replaced with standard pharmacopeia products.')) {
      saveStoredProducts(DEFAULT_PRODUCTS);
      showToast('Catalog restored to default standard products.');
      renderDashboard();
      renderProductsTable();
    }
  }

  // =========================================================================
  // 11. INITIALIZATION & EVENT LISTENERS
  // =========================================================================
  function initAdminApp() {
    // Auth login form
    const loginForm = document.getElementById('loginForm');
    const authAlert = document.getElementById('authAlert');

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('loginUsername').value.trim();
        const pass = document.getElementById('loginPassword').value.trim();
        const remember = document.getElementById('loginRemember').checked;

        const validPwd = getStoredPassword();
        if (user.toLowerCase() === 'admin' && pass === validPwd) {
          setAuthenticated(remember);
          if (authAlert) authAlert.style.display = 'none';
          document.getElementById('authOverlay').style.display = 'none';
          showToast('Welcome to Daxatej Global Admin Desk.');
          renderDashboard();
        } else {
          if (authAlert) {
            authAlert.textContent = 'Invalid credentials. Please verify username and password.';
            authAlert.style.display = 'block';
          }
        }
      });
    }

    // Logout trigger
    const logoutBtn = document.getElementById('adminLogoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        clearAuthentication();
        document.getElementById('authOverlay').style.display = 'flex';
        showToast('Logged out of Admin Desk.');
      });
    }

    // Mobile sidebar toggle
    const mobileToggle = document.getElementById('mobileToggleBtn');
    const sidebarClose = document.getElementById('sidebarCloseBtn');
    const backdrop = document.getElementById('sidebarBackdrop');

    if (mobileToggle) mobileToggle.addEventListener('click', toggleMobileSidebar);
    if (sidebarClose) sidebarClose.addEventListener('click', closeMobileSidebar);
    if (backdrop) backdrop.addEventListener('click', closeMobileSidebar);

    // Sidebar navigation links
    document.querySelectorAll('.sidebar-link').forEach(link => {
      link.addEventListener('click', (e) => {
        const tab = e.currentTarget.getAttribute('data-tab');
        if (tab) switchTab(tab);
      });
    });

    // Quick action buttons
    document.querySelectorAll('.btn-switch-tab').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tab = e.currentTarget.getAttribute('data-tab');
        if (tab) switchTab(tab);
      });
    });

    // Products filters & search
    const prodSearch = document.getElementById('productSearchInput');
    if (prodSearch) {
      prodSearch.addEventListener('input', (e) => {
        productSearchTerm = e.target.value;
        renderProductsTable();
      });
    }

    document.querySelectorAll('.prod-filter-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        document.querySelectorAll('.prod-filter-pill').forEach(p => p.classList.remove('active'));
        e.currentTarget.classList.add('active');
        productFilterCategory = e.currentTarget.getAttribute('data-category') || 'all';
        renderProductsTable();
      });
    });

    // Inquiries filters & search
    const inqSearch = document.getElementById('inquirySearchInput');
    if (inqSearch) {
      inqSearch.addEventListener('input', (e) => {
        inquirySearchTerm = e.target.value;
        renderInquiriesTable();
      });
    }

    document.querySelectorAll('.inq-filter-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        document.querySelectorAll('.inq-filter-pill').forEach(p => p.classList.remove('active'));
        e.currentTarget.classList.add('active');
        inquiryFilterStatus = e.currentTarget.getAttribute('data-status') || 'all';
        renderInquiriesTable();
      });
    });

    // Inquiries action buttons
    const btnExportCsv = document.getElementById('btnExportCsv');
    if (btnExportCsv) btnExportCsv.addEventListener('click', exportInquiriesCSV);

    const btnAddSampleInq = document.getElementById('btnAddSampleInquiry');
    if (btnAddSampleInq) btnAddSampleInq.addEventListener('click', addSampleInquiry);

    // Product Form
    const productForm = document.getElementById('productForm');
    if (productForm) productForm.addEventListener('submit', handleSaveProduct);

    const btnAddSpecRow = document.getElementById('btnAddSpecRow');
    if (btnAddSpecRow) {
      btnAddSpecRow.addEventListener('click', () => addSpecRow('', ''));
    }

    const btnCancelProduct = document.getElementById('btnCancelProduct');
    if (btnCancelProduct) {
      btnCancelProduct.addEventListener('click', () => switchTab('products'));
    }

    // Settings forms
    const settingsForm = document.getElementById('settingsForm');
    if (settingsForm) settingsForm.addEventListener('submit', handleSaveSettings);

    const pwdChangeForm = document.getElementById('pwdChangeForm');
    if (pwdChangeForm) pwdChangeForm.addEventListener('submit', handleChangePassword);

    const btnExportBackup = document.getElementById('btnExportBackup');
    if (btnExportBackup) btnExportBackup.addEventListener('click', exportFullBackupJSON);

    const importInput = document.getElementById('importBackupInput');
    if (importInput) importInput.addEventListener('change', handleImportBackup);

    const btnResetDefaults = document.getElementById('btnResetDefaults');
    if (btnResetDefaults) btnResetDefaults.addEventListener('click', resetToFactoryDefaults);

    // Modal Close Triggers
    document.querySelectorAll('.admin-modal-close, .modal-close-action').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.admin-modal-overlay').forEach(m => m.classList.remove('active'));
      });
    });

    // ESC to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.admin-modal-overlay').forEach(m => m.classList.remove('active'));
        closeMobileSidebar();
      }
    });

    // Start Live Clock
    const clockEl = document.getElementById('topbarClock');
    if (clockEl) {
      function updateClock() {
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString('en-US', { hour12: false }) + ' IST';
      }
      updateClock();
      setInterval(updateClock, 1000);
    }

    // Verify initial auth state
    if (checkAuthAndRender()) {
      renderDashboard();
    }
  }

  document.addEventListener('DOMContentLoaded', initAdminApp);

})();

/**
 * Daxatej Global - International Import & Export Corporate Application
 * Headquarters: Rajkot, Gujarat (PIN: 360410), India
 * Trade Desk: daxatej.global@gmail.com
 *
 * Strict Compliance:
 * - Pure vanilla JavaScript (zero dependencies)
 * - Zero unicode emojis (Bespoke SVG line icons only)
 * - Robust error handling, form formatting & accessibility
 * - Dynamic LocalStorage catalog sync with Admin Control Desk
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. DEFAULT MASTER PRODUCTS DATA (Pharmaceutical Excipients & Chemicals)
  // =========================================================================
  const DEFAULT_PRODUCTS_DATA = [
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

  // Helper to retrieve active product catalog synced with Admin panel and localStorage
  function getProducts() {
    try {
      const stored = localStorage.getItem('daxatej_products');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Strictly purge any legacy spice data if cached in browser
          let cleaned = parsed.filter(p => p.category !== 'spices' && !['cumin-seeds', 'coriander-seeds', 'turmeric', 'red-chilli'].includes(p.id));

          // Ensure colloidal-silica contains the rich 10-grade aqueous sol specifications
          const silicaItem = cleaned.find(p => p.id === 'colloidal-silica');
          const defaultSilica = DEFAULT_PRODUCTS_DATA.find(p => p.id === 'colloidal-silica');
          if (silicaItem && defaultSilica && (!silicaItem.grade || !silicaItem.grade.includes('(NS6)15'))) {
            Object.assign(silicaItem, defaultSilica);
            localStorage.setItem('daxatej_products', JSON.stringify(cleaned));
          } else if (cleaned.length !== parsed.length) {
            localStorage.setItem('daxatej_products', JSON.stringify(cleaned));
          }
          return cleaned;
        }
      }
    } catch (e) {
      console.warn('Error reading products from localStorage:', e);
    }
    // Seed default master data without spices
    try {
      localStorage.setItem('daxatej_products', JSON.stringify(DEFAULT_PRODUCTS_DATA));
    } catch (e) {}
    return DEFAULT_PRODUCTS_DATA;
  }

  // =========================================================================
  // 2. DOM INITIALIZATION & STATE
  // =========================================================================
  let currentCategory = 'all';
  let currentSearchQuery = '';

  // =========================================================================
  // TRADE DESK & SUPABASE CONFIGURATION (Synced with Admin Panel)
  // =========================================================================
  function getTradeConfig() {
    const defaults = {
      whatsappNumber: '917048632009',
      tradeEmail: 'daxatej.global@gmail.com',
      supabaseUrl: 'https://bxfayedljmftaddgpqfe.supabase.co',
      supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ4ZmF5ZWRsam1mdGFkZGdwcWZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE3NDEzMzEsImV4cCI6MjEwNzMxNzMzMX0.3rLzXwDiXPaFkdq3aSnXLemrvT_Fn9SF5LGkmY8mSdM',
      emailjsPublicKey: 'j4pvX0MgYrFH0nrS6',
      emailjsServiceId: 'service_7pxpfw6',
      emailjsCustomerTemplateId: 'template_6nrtr08',
      emailjsAdminTemplateId: ''
    };
    try {
      const saved = localStorage.getItem('daxatej_config');
      if (saved) {
        return Object.assign({}, defaults, JSON.parse(saved));
      }
    } catch (e) {}
    return defaults;
  }

  const TRADE_CONFIG = getTradeConfig();

  // =========================================================================
  // WHATSAPP URL GENERATION ENGINES
  // =========================================================================

  /**
   * Generates official general WhatsApp click-to-chat URL with pre-filled message
   */
  function getGeneralWhatsAppUrl() {
    const phone = TRADE_CONFIG.whatsappNumber ? TRADE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '') : '917048632009';
    const message = [
      'Hello DAXATEJ Global,',
      '',
      'I found your website and would like to enquire about your export products.',
      '',
      'Product of interest: ',
      'Required quantity: ',
      'Destination country: ',
      'Company name: ',
      '',
      'Please share your quotation, product specifications, available grades, packaging options and export terms.',
      '',
      'Thank you.'
    ].join('\n');

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  /**
   * Generates official product-specific WhatsApp click-to-chat URL with pre-filled message
   */
  function getProductWhatsAppUrl(productName) {
    const phone = TRADE_CONFIG.whatsappNumber ? TRADE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '') : '917048632009';
    const message = [
      'Hello DAXATEJ Global,',
      '',
      `I am interested in importing ${productName} from India.`,
      '',
      'Please share:',
      'Available grades and technical specifications.',
      'Latest Certificate of Analysis (COA) and relevant technical documents.',
      'Price per kg or MT.',
      'Minimum order quantity.',
      'Packaging options.',
      'Sample availability.',
      'Shipping cost and estimated delivery time.',
      'FOB, CFR and CIF quotation options.',
      '',
      'My company: ',
      'Destination country: ',
      'Required quantity: ',
      '',
      'Please contact me with your best export quotation.',
      '',
      'Thank you.'
    ].join('\n');

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  /**
   * Helper to open WhatsApp conversation safely with user notification and fallback
   */
  function openWhatsAppChat(url, targetDescription) {
    const label = targetDescription || 'DAXATEJ Global (+91 70486 32009)';
    showToast(`Opening WhatsApp chat with ${label}... Please press Send in WhatsApp to deliver your inquiry.`);

    const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      window.location.href = url;
    }
  }

  const elements = {
    mainHeader: document.getElementById('mainHeader'),
    productGrid: document.getElementById('productGrid'),
    searchInput: document.getElementById('productSearchInput'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    techTabs: document.querySelectorAll('.tech-tab-btn'),
    techPanes: document.querySelectorAll('.tech-pane'),
    rfqForm: document.getElementById('rfqForm'),
    rfqBuyerName: document.getElementById('rfqBuyerName'),
    rfqCompany: document.getElementById('rfqCompany'),
    rfqEmail: document.getElementById('rfqEmail'),
    rfqPhone: document.getElementById('rfqPhone'),
    rfqProductSelect: document.getElementById('rfqProduct'),
    rfqQuantity: document.getElementById('rfqQuantity'),
    rfqIncoterm: document.getElementById('rfqIncoterm'),
    rfqDestination: document.getElementById('rfqDestination'),
    rfqNotes: document.getElementById('rfqNotes'),
    rfqBuyerNameError: document.getElementById('rfqBuyerNameError'),
    rfqEmailError: document.getElementById('rfqEmailError'),
    rfqEmailBtn: document.getElementById('rfqEmailBtn'),
    rfqWhatsAppBtn: document.getElementById('rfqWhatsAppBtn'),
    specModal: document.getElementById('specModal'),
    specModalContent: document.getElementById('specModalContent'),
    specModalClose: document.getElementById('specModalClose'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    navLinks: document.getElementById('navLinks'),
    navBackdrop: document.getElementById('navBackdrop'),
    toastNotice: document.getElementById('toastNotice'),
    toastText: document.getElementById('toastText'),
    floatingTradeWidget: document.getElementById('floatingTradeWidget'),
    floatingTradeTrigger: document.getElementById('floatingTradeTrigger'),
    floatingTradePanel: document.getElementById('floatingTradePanel'),
    floatingCloseBtn: document.getElementById('floatingCloseBtn'),
    floatingRfqLink: document.getElementById('floatingRfqLink'),
    floatingWhatsAppLink: document.getElementById('floatingWhatsAppLink'),
    stickyWhatsAppBtn: document.getElementById('stickyWhatsAppBtn')
  };

  // Populate RFQ product dropdown from active catalog
  function populateRfqDropdown() {
    if (!elements.rfqProductSelect) return;
    const currentVal = elements.rfqProductSelect.value;
    elements.rfqProductSelect.innerHTML = '';
    const products = getProducts();
    products.forEach(prod => {
      const option = document.createElement('option');
      option.value = prod.name;
      option.textContent = prod.name;
      elements.rfqProductSelect.appendChild(option);
    });
    if (currentVal && Array.from(elements.rfqProductSelect.options).some(o => o.value === currentVal)) {
      elements.rfqProductSelect.value = currentVal;
    }
  }

  // =========================================================================
  // 3. PRODUCT CATALOG RENDERING (Minimalist, Zero Overlapping)
  // =========================================================================
  function renderProductCatalog() {
    if (!elements.productGrid) return;

    const query = currentSearchQuery.toLowerCase().trim();
    const products = getProducts();
    const filtered = products.filter(prod => {
      const matchesCategory = (currentCategory === 'all') || (prod.category === currentCategory);
      const searchableString = `${prod.name} ${prod.latinOrAlt} ${prod.casOrHs} ${prod.grade} ${prod.application} ${prod.synopsis}`.toLowerCase();
      const matchesSearch = !query || searchableString.includes(query);
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      elements.productGrid.innerHTML = `
        <div style="grid-column: 1 / -1; background: var(--color-bg-surface); border: 1px dashed var(--color-border-light); border-radius: var(--radius-md); padding: 3rem 1.5rem; text-align: center;">
          <h4 style="font-size: 1.15rem; color: var(--color-text-main); margin-bottom: 0.5rem;">No products match your criteria</h4>
          <p style="color: var(--color-text-secondary); font-size: 0.875rem; margin-bottom: 1rem;">Try searching with an alternative term or switch the category filter to "All Products".</p>
          <button type="button" class="btn btn-outline btn-sm" id="resetCatalogSearchBtn">Reset Filter & Search</button>
        </div>
      `;

      const resetBtn = document.getElementById('resetCatalogSearchBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          currentCategory = 'all';
          currentSearchQuery = '';
          if (elements.searchInput) elements.searchInput.value = '';
          elements.filterButtons.forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-filter') === 'all');
          });
          renderProductCatalog();
        });
      }
      return;
    }

    elements.productGrid.innerHTML = filtered.map(item => {
      const categoryTagClass = item.category === 'chemical' ? 'chemical' : '';
      const categoryLabel = item.category === 'pharma' ? 'Pharma Excipient' : (item.category === 'chemical' ? 'Specialty Chemical' : (item.category ? item.category.toUpperCase() : 'Product'));
      const productWaUrl = getProductWhatsAppUrl(item.name);

      return `
        <article class="product-card" data-id="${item.id}">
          <div class="product-media">
            <img src="${item.image || 'images/pharma_excipients_powder.jpg'}" alt="${item.name}" loading="lazy">
          </div>

          <div class="product-meta-strip">
            <span class="product-category-tag ${categoryTagClass}">${categoryLabel}</span>
            <span class="product-cas-tag">${item.casOrHs || ''}</span>
          </div>

          <div class="product-body">
            <h3 class="product-title">${item.name}</h3>
            <p class="product-latin-name">${item.latinOrAlt || ''}</p>

            <div class="product-specs-list">
              <div class="product-spec-row">
                <span class="spec-key">Standard:</span>
                <span class="spec-val">${item.grade || 'Export Standard'}</span>
              </div>
              <div class="product-spec-row">
                <span class="spec-key">Application:</span>
                <span class="spec-val">${item.application || 'Industrial'}</span>
              </div>
              <div class="product-spec-row">
                <span class="spec-key">Packaging:</span>
                <span class="spec-val">${item.packaging || 'Export Standard'}</span>
              </div>
            </div>

            <p class="product-synopsis">${item.synopsis || ''}</p>
          </div>

          <div class="product-footer">
            <button type="button" class="btn btn-outline btn-sm view-spec-btn" data-id="${item.id}">
              Full Spec Sheet
            </button>
            <button type="button" class="btn btn-primary btn-sm quote-product-btn" data-name="${item.name}">
              Request Quote
            </button>
            <a href="${productWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm whatsapp-product-btn" data-id="${item.id}" data-name="${item.name}" title="Instant WhatsApp Inquiry for ${item.name}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 14px; height: 14px; flex-shrink: 0;"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              WhatsApp
            </a>
          </div>
        </article>
      `;
    }).join('');

    // Attach event listeners to new card buttons
    elements.productGrid.querySelectorAll('.view-spec-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        openSpecModal(id);
      });
    });

    elements.productGrid.querySelectorAll('.quote-product-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const prodName = e.currentTarget.getAttribute('data-name');
        if (elements.rfqProductSelect) {
          elements.rfqProductSelect.value = prodName;
        }
        const rfqSection = document.getElementById('rfq');
        if (rfqSection) {
          rfqSection.scrollIntoView({ behavior: 'smooth' });
          const buyerInput = document.getElementById('rfqBuyerName');
          if (buyerInput) setTimeout(() => buyerInput.focus(), 400);
        }
      });
    });
  }

  // =========================================================================
  // 4. SPECIFICATION MODAL (Readable, Print-ready parameters)
  // =========================================================================
  function openSpecModal(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product || !elements.specModal || !elements.specModalContent) return;

    let specsHtml = '';
    if (product.specifications && product.specifications.length > 0) {
      specsHtml = `
        <div class="tech-table-wrapper" style="margin-top: 0.75rem;">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Physicochemical Parameter</th>
                <th>Monograph Standard</th>
              </tr>
            </thead>
            <tbody>
              ${product.specifications.map(s => `
                <tr>
                  <td>${s.label}</td>
                  <td>${s.value}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    const productWaUrl = getProductWhatsAppUrl(product.name);

    elements.specModalContent.innerHTML = `
      <div style="margin-bottom: 1.25rem;">
        <span class="eyebrow" style="margin-bottom: 0.25rem;">Product Technical Sheet</span>
        <h2 style="font-family: var(--font-serif); font-size: clamp(1.35rem, 3.2vw, 1.75rem); margin-bottom: 0.25rem;">${product.name}</h2>
        <p style="font-style: italic; color: var(--color-text-muted); font-size: 0.9rem; margin-bottom: 0.75rem;">${product.latinOrAlt || ''}</p>
        <p style="font-size: 0.925rem; color: var(--color-text-secondary); line-height: 1.6;">${product.synopsis || ''}</p>
      </div>

      <div style="background: var(--color-bg-subtle); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle); margin-bottom: 1.25rem;">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.75rem; font-size: 0.85rem;">
          <div><strong style="color: var(--color-text-main);">Grade / Standard:</strong> <br><span style="color: var(--color-text-secondary);">${product.grade || 'Export Standard'}</span></div>
          <div><strong style="color: var(--color-text-main);">Registration / CAS:</strong> <br><span style="color: var(--color-text-secondary); font-family: var(--font-mono);">${product.casOrHs || 'N/A'}</span></div>
          <div><strong style="color: var(--color-text-main);">Standard Packing:</strong> <br><span style="color: var(--color-text-secondary);">${product.packaging || 'Export Standard'}</span></div>
          <div><strong style="color: var(--color-text-main);">Export Port:</strong> <br><span style="color: var(--color-text-secondary);">Mundra Port / Kandla (Gujarat)</span></div>
        </div>
      </div>

      <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem;">Laboratory Specifications &amp; COA Limits</h4>
      ${specsHtml}

      <div style="margin-top: 1.5rem; display: flex; gap: 0.75rem; justify-content: flex-end; flex-wrap: wrap;">
        <button type="button" class="btn btn-outline btn-sm" id="modalCloseActionBtn">Close</button>
        <button type="button" class="btn btn-primary btn-sm" id="modalInquireActionBtn" data-name="${product.name}">Request RFQ &amp; Samples</button>
        <a href="${productWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm" id="modalWhatsAppActionBtn" title="Instant WhatsApp Inquiry for ${product.name}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 15px; height: 15px; flex-shrink: 0;"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
          WhatsApp Inquiry
        </a>
      </div>
    `;

    elements.specModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Hook internal modal buttons
    const closeBtn = document.getElementById('modalCloseActionBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeSpecModal);

    const inquireBtn = document.getElementById('modalInquireActionBtn');
    if (inquireBtn) {
      inquireBtn.addEventListener('click', (e) => {
        const prodName = e.currentTarget.getAttribute('data-name');
        closeSpecModal();
        if (elements.rfqProductSelect) elements.rfqProductSelect.value = prodName;
        const rfqSection = document.getElementById('rfq');
        if (rfqSection) {
          rfqSection.scrollIntoView({ behavior: 'smooth' });
          const buyerInput = document.getElementById('rfqBuyerName');
          if (buyerInput) setTimeout(() => buyerInput.focus(), 400);
        }
      });
    }
  }

  function closeSpecModal() {
    if (!elements.specModal) return;
    elements.specModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // =========================================================================
  // 5. TOAST NOTIFICATION UTILITY
  // =========================================================================
  let toastTimer = null;
  function showToast(message) {
    if (!elements.toastNotice || !elements.toastText) return;
    elements.toastText.textContent = message;
    elements.toastNotice.classList.add('active');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      elements.toastNotice.classList.remove('active');
    }, 3200);
  }

  // Copy email utility
  window.copyTradeEmail = function () {
    const email = TRADE_CONFIG.tradeEmail || 'daxatej.global@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email)
        .then(() => showToast('Email copied to clipboard: ' + email))
        .catch(() => fallbackCopy(email));
    } else {
      fallbackCopy(email);
    }
  };

  function fallbackCopy(text) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast('Email copied: ' + text);
  }

  // =========================================================================
  // 6. COMMERCIAL RFQ & INQUIRY ENGINES
  // =========================================================================
  function collectRfqFormData() {
    const buyerName = document.getElementById('rfqBuyerName')?.value.trim() || '';
    const company = document.getElementById('rfqCompany')?.value.trim() || '';
    const email = document.getElementById('rfqEmail')?.value.trim() || '';
    const phone = document.getElementById('rfqPhone')?.value.trim() || '';
    const product = document.getElementById('rfqProduct')?.value.trim() || 'Sodium Starch Glycolate';
    const quantity = document.getElementById('rfqQuantity')?.value.trim() || 'FCL Container Trial';
    const incoterm = document.getElementById('rfqIncoterm')?.value.trim() || 'FOB Mundra Port';
    const destination = document.getElementById('rfqDestination')?.value.trim() || '';
    const notes = document.getElementById('rfqNotes')?.value.trim() || '';

    return { buyerName, company, email, phone, product, quantity, incoterm, destination, notes };
  }

  function clearRfqErrors() {
    if (elements.rfqBuyerName) elements.rfqBuyerName.classList.remove('input-error');
    if (elements.rfqEmail) elements.rfqEmail.classList.remove('input-error');
    if (elements.rfqBuyerNameError) elements.rfqBuyerNameError.textContent = '';
    if (elements.rfqEmailError) elements.rfqEmailError.textContent = '';
  }

  function validateRfqForm(data) {
    clearRfqErrors();
    let isValid = true;
    let firstInvalidField = null;

    if (!data.buyerName) {
      if (elements.rfqBuyerName) {
        elements.rfqBuyerName.classList.add('input-error');
        if (!firstInvalidField) firstInvalidField = elements.rfqBuyerName;
      }
      if (elements.rfqBuyerNameError) {
        elements.rfqBuyerNameError.textContent = 'Please enter your contact or representative name.';
      }
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
      if (elements.rfqEmail) {
        elements.rfqEmail.classList.add('input-error');
        if (!firstInvalidField) firstInvalidField = elements.rfqEmail;
      }
      if (elements.rfqEmailError) {
        elements.rfqEmailError.textContent = 'Please provide a valid trade email address (e.g. name@company.com).';
      }
      isValid = false;
    }

    if (!isValid && firstInvalidField) {
      firstInvalidField.focus();
    }

    return isValid;
  }

  // Save inquiry lead locally for Admin Panel management
  function saveInquiryLocally(data, channel) {
    try {
      const raw = localStorage.getItem('daxatej_inquiries');
      const list = raw ? JSON.parse(raw) : [];
      const item = {
        id: 'inq_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
        date: new Date().toISOString(),
        buyerName: data.buyerName,
        company: data.company || '',
        email: data.email,
        phone: data.phone || '',
        product: data.product,
        quantity: data.quantity || '',
        incoterm: data.incoterm || 'FOB Mundra Port',
        destination: data.destination || '',
        notes: data.notes || '',
        channel: channel,
        status: 'new'
      };
      list.unshift(item);
      localStorage.setItem('daxatej_inquiries', JSON.stringify(list));
      console.info('Inquiry lead recorded locally for Admin Panel.');
    } catch (err) {
      console.warn('Could not record lead in localStorage:', err);
    }
  }

  // Save inquiry lead asynchronously to Supabase database (if configured)
  async function saveInquiryToSupabase(data, channel) {
    if (!TRADE_CONFIG.supabaseUrl || !TRADE_CONFIG.supabaseAnonKey) {
      return;
    }
    try {
      const endpoint = `${TRADE_CONFIG.supabaseUrl.replace(/\/$/, '')}/rest/v1/inquiries`;
      const payload = {
        buyer_name: data.buyerName,
        company: data.company || null,
        email: data.email,
        phone: data.phone || null,
        product: data.product,
        quantity: data.quantity || null,
        incoterm: data.incoterm || null,
        destination_port: data.destination || null,
        notes: data.notes || null,
        channel: channel
      };

      await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': TRADE_CONFIG.supabaseAnonKey,
          'Authorization': `Bearer ${TRADE_CONFIG.supabaseAnonKey}`,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(payload)
      });
      console.info('Inquiry lead successfully recorded in Supabase.');
    } catch (err) {
      console.warn('Could not record lead in Supabase:', err);
    }
  }

  // =========================================================================
  // EMAILJS AUTOMATED NOTIFICATIONS (Customer Thank You & Admin Alerts)
  // =========================================================================
  function initEmailJS() {
    if (window.emailjs && TRADE_CONFIG.emailjsPublicKey) {
      try {
        window.emailjs.init({
          publicKey: TRADE_CONFIG.emailjsPublicKey
        });
        console.info('EmailJS initialized successfully.');
      } catch (err) {
        console.warn('EmailJS initialization warning:', err);
      }
    }
  }

  async function sendInquiryViaEmailJS(data) {
    if (!window.emailjs || !TRADE_CONFIG.emailjsPublicKey || !TRADE_CONFIG.emailjsServiceId || !TRADE_CONFIG.emailjsCustomerTemplateId) {
      return false;
    }
    try {
      const templateParams = {
        buyer_name: data.buyerName,
        to_name: data.buyerName,
        name: data.buyerName,
        user_name: data.buyerName,
        customer_email: data.email,
        to_email: data.email,
        email: data.email,
        user_email: data.email,
        reply_to: TRADE_CONFIG.tradeEmail,
        from_name: 'Daxatej Global Exports',
        company: data.company || 'Commercial Importer',
        phone: data.phone || 'Not Specified',
        product: data.product,
        quantity: data.quantity || 'Consignment Trial',
        incoterm: data.incoterm || 'FOB Mundra Port',
        destination: data.destination || 'Origin Quote Requested',
        notes: data.notes || 'Quotation and technical monograph review requested.',
        message: `Inquiry for ${data.product}. Target Quantity: ${data.quantity || 'Trial'}. IncoTerm: ${data.incoterm || 'FOB'}. Destination: ${data.destination || 'TBD'}. Notes: ${data.notes || 'None'}`,
        trade_email: TRADE_CONFIG.tradeEmail,
        trade_phone: '+91 70486 32009',
        website_url: 'https://www.daxatej.com'
      };

      // 1. Send Auto-Reply Thank-You confirmation to the customer
      await window.emailjs.send(
        TRADE_CONFIG.emailjsServiceId,
        TRADE_CONFIG.emailjsCustomerTemplateId,
        templateParams
      );

      // 2. Also send internal notification to Daxatej Trade Desk if admin template ID is configured
      if (TRADE_CONFIG.emailjsAdminTemplateId) {
        await window.emailjs.send(
          TRADE_CONFIG.emailjsServiceId,
          TRADE_CONFIG.emailjsAdminTemplateId,
          templateParams
        );
      }

      return true;
    } catch (err) {
      console.warn('EmailJS dispatch failed:', err);
      return false;
    }
  }

  // A. Generate Formal Email RFQ
  async function handleEmailRfq(e) {
    if (e) e.preventDefault();
    const data = collectRfqFormData();
    if (!validateRfqForm(data)) return;

    showToast('Saving inquiry and preparing export quotation...');
    saveInquiryLocally(data, 'email');
    saveInquiryToSupabase(data, 'email').catch(() => {});

    // Attempt automated dispatch via EmailJS if configured
    let emailJsSuccess = false;
    if (TRADE_CONFIG.emailjsPublicKey && TRADE_CONFIG.emailjsServiceId && TRADE_CONFIG.emailjsCustomerTemplateId) {
      showToast('Sending automated confirmation email...');
      emailJsSuccess = await sendInquiryViaEmailJS(data);
    }

    if (emailJsSuccess) {
      showToast('Inquiry submitted! Confirmation email sent to your inbox.');
      alert(`Thank you, ${data.buyerName}! Your inquiry for ${data.product} has been successfully submitted.\n\nA confirmation email has been sent to ${data.email}. Our commercial export desk in Rajkot will contact you within 24 hours.`);
      if (elements.rfqForm) elements.rfqForm.reset();
      clearRfqErrors();
      return;
    }

    // Fallback: Draft official email via client mail app
    const subject = encodeURIComponent(`Commercial Export RFQ: ${data.product} - ${data.company || data.buyerName}`);
    const bodyText = [
      `To: Daxatej Global - Export Trade Desk (Rajkot, Gujarat, India)`,
      `Email: ${TRADE_CONFIG.tradeEmail}`,
      `----------------------------------------------------------------------`,
      `COMMERCIAL EXPORT QUOTATION INQUIRY`,
      `----------------------------------------------------------------------`,
      `Buyer / Contact Name: ${data.buyerName}`,
      `Company / Entity:     ${data.company || 'Not Specified'}`,
      `Buyer Email:          ${data.email}`,
      `Buyer Phone / Tel:    ${data.phone || 'Not Specified'}`,
      ``,
      `Requested Product:    ${data.product}`,
      `Target Quantity:      ${data.quantity || 'Consignment Quote'}`,
      `Preferred IncoTerm:   ${data.incoterm}`,
      `Discharge / Sea Port: ${data.destination || 'To be specified'}`,
      ``,
      `Special Technical / Monograph Requirements:`,
      data.notes || 'Please provide current FOB Mundra / CIF quote along with standard COA & Technical Data Sheet.',
      `----------------------------------------------------------------------`,
      `Sent via Daxatej Global Corporate Trade Portal`
    ].join('\n');

    const mailtoUrl = `mailto:${TRADE_CONFIG.tradeEmail}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoUrl;
  }

  // B. Generate Instant WhatsApp RFQ
  function handleWhatsAppRfq(e) {
    if (e) e.preventDefault();
    const data = collectRfqFormData();
    if (!validateRfqForm(data)) return;

    // Collect all values actually entered by the user and build structured message
    const lines = [
      'Hello DAXATEJ Global,',
      '',
      'I would like to request an export quotation for the following consignment:',
      '',
      `• Contact Person: ${data.buyerName}`
    ];
    if (data.company) lines.push(`• Company: ${data.company}`);
    lines.push(`• Business Email: ${data.email}`);
    if (data.phone) lines.push(`• Telephone / WhatsApp: ${data.phone}`);
    lines.push(`• Product Line: ${data.product}`);
    if (data.quantity) lines.push(`• Required Quantity: ${data.quantity}`);
    lines.push(`• Preferred Incoterm: ${data.incoterm}`);
    if (data.destination) lines.push(`• Destination Port & Country: ${data.destination}`);
    if (data.notes) lines.push(`• Technical / Packaging Notes: ${data.notes}`);
    lines.push('');
    lines.push('Please share your quotation, product specifications, available grades, packaging options and export terms.');
    lines.push('');
    lines.push('Thank you.');

    const message = lines.join('\n');
    const phone = TRADE_CONFIG.whatsappNumber ? TRADE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '') : '917048632009';
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    // Save lead locally and in Supabase
    saveInquiryLocally(data, 'whatsapp');
    saveInquiryToSupabase(data, 'whatsapp').catch(() => {});
    if (TRADE_CONFIG.emailjsPublicKey && TRADE_CONFIG.emailjsServiceId && TRADE_CONFIG.emailjsCustomerTemplateId) {
      sendInquiryViaEmailJS(data).catch(() => {});
    }

    // Open WhatsApp chat directly with target notification and popup fallback
    openWhatsAppChat(waUrl, 'Commercial Export RFQ');
  }

  // =========================================================================
  // 7. EVENT LISTENERS SETUP
  // =========================================================================
  function initEventListeners() {
    // Search input
    if (elements.searchInput) {
      elements.searchInput.addEventListener('input', (e) => {
        currentSearchQuery = e.target.value;
        renderProductCatalog();
      });
    }

    // Category filter tabs
    elements.filterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        elements.filterButtons.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        currentCategory = e.currentTarget.getAttribute('data-filter') || 'all';
        renderProductCatalog();
      });
    });

    // Technical tabs
    elements.techTabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        const targetId = e.currentTarget.getAttribute('data-target');
        elements.techTabs.forEach(t => t.classList.remove('active'));
        elements.techPanes.forEach(p => p.classList.remove('active'));

        e.currentTarget.classList.add('active');
        const targetPane = document.getElementById(targetId);
        if (targetPane) targetPane.classList.add('active');
      });
    });

    // Monograph tab "Request Quote" buttons: preselects product in RFQ & smooth-scrolls
    document.querySelectorAll('.tech-quote-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetProduct = e.currentTarget.getAttribute('data-product');
        if (targetProduct && elements.rfqProductSelect) {
          let matched = false;
          for (let i = 0; i < elements.rfqProductSelect.options.length; i++) {
            if (elements.rfqProductSelect.options[i].text.toLowerCase().includes(targetProduct.toLowerCase()) ||
                elements.rfqProductSelect.options[i].value.toLowerCase().includes(targetProduct.toLowerCase())) {
              elements.rfqProductSelect.selectedIndex = i;
              matched = true;
              break;
            }
          }
          if (!matched) {
            elements.rfqProductSelect.value = targetProduct;
          }
        }
        const rfqSection = document.getElementById('rfq');
        if (rfqSection) {
          rfqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setTimeout(() => {
          if (elements.rfqBuyerName) elements.rfqBuyerName.focus();
        }, 500);
      });
    });

    // Real-time error clearing on typing in RFQ inputs
    if (elements.rfqBuyerName) {
      elements.rfqBuyerName.addEventListener('input', () => {
        elements.rfqBuyerName.classList.remove('input-error');
        if (elements.rfqBuyerNameError) elements.rfqBuyerNameError.textContent = '';
      });
    }
    if (elements.rfqEmail) {
      elements.rfqEmail.addEventListener('input', () => {
        elements.rfqEmail.classList.remove('input-error');
        if (elements.rfqEmailError) elements.rfqEmailError.textContent = '';
      });
    }

    // Modal close triggers
    if (elements.specModalClose) {
      elements.specModalClose.addEventListener('click', closeSpecModal);
    }
    if (elements.specModal) {
      elements.specModal.addEventListener('click', (e) => {
        if (e.target === elements.specModal) closeSpecModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && elements.specModal && elements.specModal.classList.contains('active')) {
        closeSpecModal();
      }
    });

    // RFQ form buttons
    if (elements.rfqEmailBtn) {
      elements.rfqEmailBtn.addEventListener('click', handleEmailRfq);
    }
    if (elements.rfqWhatsAppBtn) {
      elements.rfqWhatsAppBtn.addEventListener('click', handleWhatsAppRfq);
    }

    // Floating Dual-Channel Contact Widget
    if (elements.floatingTradeTrigger && elements.floatingTradePanel) {
      function toggleFloatingPanel(open) {
        const isOpen = typeof open === 'boolean' ? open : !elements.floatingTradePanel.classList.contains('active');
        elements.floatingTradePanel.classList.toggle('active', isOpen);
        elements.floatingTradePanel.setAttribute('aria-hidden', !isOpen);
      }

      elements.floatingTradeTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFloatingPanel();
      });

      if (elements.floatingCloseBtn) {
        elements.floatingCloseBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleFloatingPanel(false);
        });
      }

      if (elements.floatingRfqLink) {
        elements.floatingRfqLink.addEventListener('click', () => {
          toggleFloatingPanel(false);
        });
      }

      // Close when clicking anywhere outside
      document.addEventListener('click', (e) => {
        if (elements.floatingTradeWidget && !elements.floatingTradeWidget.contains(e.target)) {
          toggleFloatingPanel(false);
        }
      });

      // Update floating WhatsApp link with official prefilled general message
      if (elements.floatingWhatsAppLink) {
        elements.floatingWhatsAppLink.href = getGeneralWhatsAppUrl();
      }
      if (elements.stickyWhatsAppBtn) {
        elements.stickyWhatsAppBtn.href = getGeneralWhatsAppUrl();
      }
    }

    // Mobile navigation toggle with backdrop & dynamic header offset
    if (elements.mobileMenuBtn && elements.navLinks) {
      function toggleMobileMenu(open) {
        const isOpen = typeof open === 'boolean' ? open : !elements.navLinks.classList.contains('open');
        elements.navLinks.classList.toggle('open', isOpen);
        if (elements.navBackdrop) elements.navBackdrop.classList.toggle('active', isOpen);
        elements.mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        elements.mobileMenuBtn.classList.toggle('active', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';

        // Dynamically anchor drawer directly below the sticky header across all scroll positions
        if (isOpen && elements.mainHeader) {
          const headerBottom = elements.mainHeader.getBoundingClientRect().bottom;
          elements.navLinks.style.top = `${Math.max(0, headerBottom)}px`;
          elements.navLinks.style.maxHeight = `calc(100vh - ${Math.max(0, headerBottom)}px)`;
        }
      }

      elements.mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
      if (elements.navBackdrop) {
        elements.navBackdrop.addEventListener('click', () => toggleMobileMenu(false));
      }

      // Close mobile menu on clicking any navigation link or CTA in drawer
      elements.navLinks.querySelectorAll('a, button').forEach(link => {
        link.addEventListener('click', () => {
          toggleMobileMenu(false);
        });
      });

      // Close mobile menu on ESC
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.navLinks.classList.contains('open')) {
          toggleMobileMenu(false);
        }
      });

      // Close mobile menu if resizing back to desktop
      window.addEventListener('resize', () => {
        if (window.innerWidth >= 992 && elements.navLinks.classList.contains('open')) {
          toggleMobileMenu(false);
        }
      });
    }

    // Active link highlighting on scroll
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY + 120;
      const sections = document.querySelectorAll('section[id]');
      sections.forEach(sec => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        if (scrollPos >= top && scrollPos < top + height) {
          document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { passive: true });
  }

  // =========================================================================
  // 8. BOOTSTRAP APPLICATION
  // =========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    initEmailJS();
    populateRfqDropdown();
    renderProductCatalog();
    initEventListeners();
  });

})();

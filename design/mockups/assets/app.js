/**
 * SEVAK - AI Document Assistant
 * Main JavaScript File
 */

// ============================================
// Configuration & Constants
// ============================================

const CONFIG = {
  STORAGE_KEYS: {
    THEME: 'sevak_theme',
    AI_AUTO_TOGGLE: 'sevak_ai_auto',
    HOME_TAB: 'sevak_home_tab'
  },
  DEFAULTS: {
    THEME: 'dark',
    AI_AUTO_TOGGLE: true,
    HOME_TAB: 'dashboard'
  }
};

// Mock data for documents
const MOCK_DOCUMENTS = [
  {
    id: 1,
    title: 'Passport - John Doe',
    category: 'Identity',
    expiryDate: '2024-03-15',
    daysLeft: 25,
    status: 'warning',
    aiSummary: 'Indian Passport issued to John Doe. Passport number: A1234567. Valid for international travel. Contains emergency contact information.'
  },
  {
    id: 2,
    title: 'Car Insurance Policy',
    category: 'Insurance',
    expiryDate: '2024-02-28',
    daysLeft: 10,
    status: 'danger',
    aiSummary: 'Comprehensive car insurance policy by SafeDrive Insurance. Policy covers third party liability, own damage, and personal accident. Premium: ₹12,500/year.'
  },
  {
    id: 3,
    title: 'Driving License',
    category: 'Identity',
    expiryDate: '2025-06-20',
    daysLeft: 480,
    status: 'success',
    aiSummary: 'Driving license issued by RTO Mumbai. License class: LMV. Valid for light motor vehicles and motorcycles.'
  },
  {
    id: 4,
    title: 'Health Insurance Card',
    category: 'Insurance',
    expiryDate: '2024-04-01',
    daysLeft: 42,
    status: 'warning',
    aiSummary: 'Family floater health insurance policy. Sum insured: ₹5,00,000. Covers hospitalization, day care procedures, and pre/post hospitalization expenses.'
  },
  {
    id: 5,
    title: 'Property Tax Receipt',
    category: 'Tax',
    expiryDate: '2024-03-31',
    daysLeft: 41,
    status: 'warning',
    aiSummary: 'Property tax payment receipt for FY 2023-24. Property ID: MH-MUM-2345. Total amount paid: ₹18,750.'
  },
  {
    id: 6,
    title: 'Aadhaar Card',
    category: 'Identity',
    expiryDate: null,
    daysLeft: null,
    status: 'success',
    aiSummary: '12-digit unique identification number issued by UIDAI. Contains demographic and biometric information. Linked with mobile number.'
  }
];

// AI Categories
const AI_CATEGORIES = [
  'Identity',
  'Insurance',
  'Tax',
  'Medical',
  'Education',
  'Financial',
  'Legal',
  'Property',
  'Vehicle',
  'Other'
];

// Sample voice commands
const VOICE_COMMANDS = [
  { icon: '📋', text: 'Show my expiring documents' },
  { icon: '🔍', text: 'Search for passport' },
  { icon: '📸', text: 'Scan a new document' },
  { icon: '📁', text: 'Show all insurance documents' },
  { icon: '🔔', text: 'Set reminder for car insurance' },
  { icon: '📤', text: 'Share my driving license' }
];

// ============================================
// Utility Functions
// ============================================

/**
 * Get value from localStorage with fallback
 */
function getStorageItem(key, defaultValue) {
  try {
    const item = localStorage.getItem(key);
    return item !== null ? JSON.parse(item) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
}

/**
 * Set value in localStorage
 */
function setStorageItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Error saving to localStorage:', e);
  }
}

/**
 * Get URL parameter
 */
function getUrlParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

/**
 * Format date to display string
 */
function formatDate(dateString) {
  if (!dateString) return 'No expiry';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

/**
 * Get status badge HTML
 */
function getStatusBadge(status, daysLeft) {
  if (status === 'danger') {
    return `<span class="doc-badge danger">${daysLeft} days left</span>`;
  } else if (status === 'warning') {
    return `<span class="doc-badge warning">${daysLeft} days left</span>`;
  } else if (status === 'success' && daysLeft) {
    return `<span class="doc-badge success">Valid</span>`;
  }
  return `<span class="doc-badge success">No expiry</span>`;
}

/**
 * Get document icon based on category
 */
function getDocIcon(category) {
  const icons = {
    'Identity': '🪪',
    'Insurance': '🛡️',
    'Tax': '📊',
    'Medical': '🏥',
    'Education': '🎓',
    'Financial': '💰',
    'Legal': '⚖️',
    'Property': '🏠',
    'Vehicle': '🚗',
    'Other': '📄'
  };
  return icons[category] || '📄';
}

// ============================================
// Theme Management
// ============================================

/**
 * Initialize theme from storage
 */
function initTheme() {
  // Clear old cached theme on first load to ensure dark theme is default
  const savedTheme = getStorageItem(CONFIG.STORAGE_KEYS.THEME, CONFIG.DEFAULTS.THEME);
  setTheme(savedTheme);
}

/**
 * Set theme
 */
function setTheme(theme) {
  // For dark theme (default), remove data-theme attribute to use :root styles
  // For light theme, set data-theme="light"
  if (theme === 'dark') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', theme);
  }
  setStorageItem(CONFIG.STORAGE_KEYS.THEME, theme);
  updateThemeToggleIcon(theme);
}

/**
 * Toggle theme
 */
function toggleTheme() {
  const hasLightTheme = document.documentElement.getAttribute('data-theme') === 'light';
  const currentTheme = hasLightTheme ? 'light' : 'dark';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
}

/**
 * Update theme toggle icon
 */
function updateThemeToggleIcon(theme) {
  // CSS handles this via [data-theme="light"] selectors
  // This function is kept for compatibility but icons are controlled via CSS
}

// ============================================
// Tab Management
// ============================================

/**
 * Initialize tabs
 */
function initTabs() {
  const savedTab = getStorageItem(CONFIG.STORAGE_KEYS.HOME_TAB, CONFIG.DEFAULTS.HOME_TAB);
  switchTab(savedTab);
}

/**
 * Switch tab
 */
function switchTab(tabId) {
  // Update tab buttons
  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.remove('active');
    if (tab.dataset.tab === tabId) {
      tab.classList.add('active');
    }
  });

  // Update tab panels
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.remove('active');
    if (panel.id === `${tabId}-panel`) {
      panel.classList.add('active');
    }
  });

  // Save preference
  setStorageItem(CONFIG.STORAGE_KEYS.HOME_TAB, tabId);
}

// ============================================
// AI Auto-Suggest
// ============================================

/**
 * Initialize AI auto toggle
 */
function initAIAutoToggle() {
  const toggle = document.getElementById('ai-auto-toggle');
  if (toggle) {
    const isEnabled = getStorageItem(CONFIG.STORAGE_KEYS.AI_AUTO_TOGGLE, CONFIG.DEFAULTS.AI_AUTO_TOGGLE);
    toggle.checked = isEnabled;

    if (isEnabled) {
      runAIClassification();
    }
  }
}

/**
 * Toggle AI auto-suggest
 */
function toggleAIAuto() {
  const toggle = document.getElementById('ai-auto-toggle');
  if (toggle) {
    const isEnabled = toggle.checked;
    setStorageItem(CONFIG.STORAGE_KEYS.AI_AUTO_TOGGLE, isEnabled);

    if (isEnabled) {
      runAIClassification();
    }
  }
}

/**
 * Simulate AI classification
 */
function runAIClassification() {
  const aiProcessing = document.getElementById('ai-processing');
  const aiResult = document.getElementById('ai-result');
  const titleInput = document.getElementById('doc-title');
  const categorySelect = document.getElementById('doc-category');
  const expiryInput = document.getElementById('doc-expiry');
  const reminderSelect = document.getElementById('doc-reminder');

  if (!aiProcessing || !aiResult) return;

  // Show processing
  aiProcessing.classList.remove('hidden');
  aiResult.classList.add('hidden');

  // Simulate AI processing delay
  setTimeout(() => {
    // Hide processing, show result
    aiProcessing.classList.add('hidden');
    aiResult.classList.remove('hidden');

    // Fill in AI suggestions
    if (titleInput) titleInput.value = 'Car Insurance Policy - 2024';
    if (categorySelect) categorySelect.value = 'Insurance';
    if (expiryInput) expiryInput.value = '2024-12-31';
    if (reminderSelect) reminderSelect.value = '30';

    // Add animation to fields
    [titleInput, categorySelect, expiryInput, reminderSelect].forEach(el => {
      if (el) {
        el.style.animation = 'none';
        el.offsetHeight; // Trigger reflow
        el.style.animation = 'highlightField 1s ease';
      }
    });
  }, 2000);
}

// Add highlight animation
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes highlightField {
    0% { box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.5); }
    100% { box-shadow: none; }
  }
`;
document.head.appendChild(styleSheet);

// ============================================
// Search Functionality
// ============================================

/**
 * Handle search
 */
function handleSearch(event) {
  if (event.key === 'Enter' || event.type === 'click') {
    const searchInput = document.getElementById('search-input') || document.getElementById('home-search-input');
    if (searchInput && searchInput.value.trim()) {
      window.location.href = `search.html?q=${encodeURIComponent(searchInput.value.trim())}`;
    }
  }
}

/**
 * Initialize search results page
 */
function initSearchResults() {
  const query = getUrlParam('q');
  const queryDisplay = document.getElementById('search-query-display');
  const resultsContainer = document.getElementById('search-results-container');

  if (queryDisplay && query) {
    queryDisplay.innerHTML = `Showing results for "<strong>${query}</strong>"`;
  }

  if (resultsContainer) {
    // Filter mock documents based on query
    const results = MOCK_DOCUMENTS.filter(doc =>
      doc.title.toLowerCase().includes(query?.toLowerCase() || '') ||
      doc.category.toLowerCase().includes(query?.toLowerCase() || '')
    );

    if (results.length > 0) {
      resultsContainer.innerHTML = results.map(doc => createDocListItem(doc)).join('');
    } else {
      resultsContainer.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">🔍</div>
          <p>No documents found for "${query}"</p>
        </div>
      `;
    }
  }
}

/**
 * Create document list item HTML
 */
function createDocListItem(doc) {
  return `
    <a href="doc.html?id=${doc.id}" class="doc-item">
      <div class="doc-thumb">${getDocIcon(doc.category)}</div>
      <div class="doc-info">
        <div class="doc-title">${doc.title}</div>
        <div class="doc-meta">
          <span>${doc.category}</span>
          <span>•</span>
          ${getStatusBadge(doc.status, doc.daysLeft)}
        </div>
      </div>
      <span class="doc-arrow">›</span>
    </a>
  `;
}

// ============================================
// Document Detail
// ============================================

/**
 * Initialize document detail page
 */
function initDocDetail() {
  const docId = parseInt(getUrlParam('id')) || 1;
  const doc = MOCK_DOCUMENTS.find(d => d.id === docId) || MOCK_DOCUMENTS[0];

  // Update page content
  const titleEl = document.getElementById('doc-detail-title');
  const categoryEl = document.getElementById('doc-detail-category');
  const expiryEl = document.getElementById('doc-detail-expiry');
  const summaryEl = document.getElementById('doc-detail-summary');
  const iconEl = document.getElementById('doc-detail-icon');

  if (titleEl) titleEl.textContent = doc.title;
  if (categoryEl) categoryEl.textContent = doc.category;
  if (expiryEl) expiryEl.textContent = formatDate(doc.expiryDate);
  if (summaryEl) summaryEl.textContent = doc.aiSummary;
  if (iconEl) iconEl.textContent = getDocIcon(doc.category);
}

// ============================================
// Modal Management
// ============================================

/**
 * Show modal
 */
function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

/**
 * Hide modal
 */
function hideModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/**
 * Confirm delete document
 */
function confirmDelete() {
  hideModal('delete-modal');
  // Simulate deletion
  alert('Document deleted successfully!');
  window.location.href = 'index.html';
}

// ============================================
// Voice Assistant
// ============================================

let isListening = false;

/**
 * Toggle voice listening
 */
function toggleVoice() {
  const voiceBtn = document.getElementById('voice-btn');
  const voiceStatus = document.getElementById('voice-status');

  isListening = !isListening;

  if (isListening) {
    voiceBtn?.classList.add('active');
    if (voiceStatus) voiceStatus.textContent = 'Listening...';
    showModal('voice-modal');

    // Simulate voice recognition
    setTimeout(() => {
      hideModal('voice-modal');
      isListening = false;
      voiceBtn?.classList.remove('active');
      if (voiceStatus) voiceStatus.textContent = 'Tap to speak';
    }, 3000);
  } else {
    voiceBtn?.classList.remove('active');
    if (voiceStatus) voiceStatus.textContent = 'Tap to speak';
    hideModal('voice-modal');
  }
}

/**
 * Execute voice command
 */
function executeCommand(command) {
  alert(`Executing command: "${command}"`);
}

// ============================================
// Dashboard Data
// ============================================

/**
 * Initialize dashboard
 */
function initDashboard() {
  // Update KPIs
  const totalDocsEl = document.getElementById('total-docs');
  const expiringDocsEl = document.getElementById('expiring-docs');
  const categoriesEl = document.getElementById('categories-count');

  if (totalDocsEl) totalDocsEl.textContent = MOCK_DOCUMENTS.length;
  if (expiringDocsEl) {
    const expiring = MOCK_DOCUMENTS.filter(d => d.daysLeft && d.daysLeft <= 45).length;
    expiringDocsEl.textContent = expiring;
  }
  if (categoriesEl) {
    const categories = new Set(MOCK_DOCUMENTS.map(d => d.category)).size;
    categoriesEl.textContent = categories;
  }

  // Render expiring documents list
  const expiringList = document.getElementById('expiring-list');
  if (expiringList) {
    const expiringDocs = MOCK_DOCUMENTS
      .filter(d => d.daysLeft && d.daysLeft <= 60)
      .sort((a, b) => a.daysLeft - b.daysLeft);

    expiringList.innerHTML = expiringDocs.map(doc => createDocListItem(doc)).join('');
  }
}

/**
 * Initialize reminders page
 */
function initReminders() {
  const remindersList = document.getElementById('reminders-list');
  if (remindersList) {
    const expiringDocs = MOCK_DOCUMENTS
      .filter(d => d.daysLeft && d.daysLeft <= 90)
      .sort((a, b) => a.daysLeft - b.daysLeft);

    remindersList.innerHTML = expiringDocs.map(doc => createDocListItem(doc)).join('');
  }
}

// ============================================
// Quick Search Panel
// ============================================

/**
 * Initialize quick search in home
 */
function initQuickSearch() {
  const quickResults = document.getElementById('quick-results');
  if (quickResults) {
    // Show sample documents
    const sampleDocs = MOCK_DOCUMENTS.slice(0, 3);
    quickResults.innerHTML = sampleDocs.map(doc => createDocListItem(doc)).join('');
  }
}

// ============================================
// Category Dropdown
// ============================================

/**
 * Initialize category dropdown
 */
function initCategoryDropdown() {
  const categorySelect = document.getElementById('doc-category');
  if (categorySelect) {
    AI_CATEGORIES.forEach(category => {
      const option = document.createElement('option');
      option.value = category;
      option.textContent = category;
      categorySelect.appendChild(option);
    });
  }
}

// ============================================
// Navigation
// ============================================

/**
 * Go back to previous page
 */
function goBack() {
  if (document.referrer && document.referrer.includes(window.location.origin)) {
    window.history.back();
  } else {
    window.location.href = 'index.html';
  }
}

// ============================================
// Scan Page
// ============================================

/**
 * Capture photo (simulated)
 */
function capturePhoto() {
  // Simulate capture
  const captureBtn = document.getElementById('capture-btn');
  if (captureBtn) {
    captureBtn.style.transform = 'scale(0.9)';
    setTimeout(() => {
      captureBtn.style.transform = 'scale(1)';
      window.location.href = 'review.html';
    }, 200);
  }
}

/**
 * Open gallery
 */
function openGallery() {
  // Simulate gallery picker
  window.location.href = 'review.html';
}

// ============================================
// Save Document
// ============================================

/**
 * Save document (simulated)
 */
function saveDocument() {
  const title = document.getElementById('doc-title')?.value;
  const category = document.getElementById('doc-category')?.value;

  if (!title || !category) {
    alert('Please fill in all required fields');
    return;
  }

  // Simulate save
  alert('Document saved successfully!');
  window.location.href = 'index.html';
}

// ============================================
// Share Functions
// ============================================

/**
 * Share document
 */
function shareDocument() {
  if (navigator.share) {
    navigator.share({
      title: 'Document from Sevak',
      text: 'Check out this document',
      url: window.location.href
    });
  } else {
    alert('Share feature will open native share dialog on mobile');
  }
}

/**
 * Export document
 */
function exportDocument() {
  alert('Document will be exported as PDF');
}

/**
 * Edit document
 */
function editDocument() {
  const docId = getUrlParam('id') || 1;
  alert(`Opening editor for document ${docId}`);
}

// ============================================
// Settings Functions
// ============================================

/**
 * Initialize settings page
 */
function initSettings() {
  // Load saved preferences
  const aiAutoSetting = document.getElementById('settings-ai-auto');
  if (aiAutoSetting) {
    const isEnabled = getStorageItem(CONFIG.STORAGE_KEYS.AI_AUTO_TOGGLE, CONFIG.DEFAULTS.AI_AUTO_TOGGLE);
    aiAutoSetting.checked = isEnabled;
  }
}

/**
 * Toggle setting
 */
function toggleSetting(key, value) {
  setStorageItem(key, value);
}

// ============================================
// Voice Commands List
// ============================================

/**
 * Render voice commands
 */
function renderVoiceCommands() {
  const commandList = document.getElementById('command-list');
  if (commandList) {
    commandList.innerHTML = VOICE_COMMANDS.map(cmd => `
      <div class="command-item" onclick="executeCommand('${cmd.text}')">
        <span class="command-icon">${cmd.icon}</span>
        <span>"${cmd.text}"</span>
      </div>
    `).join('');
  }
}

// ============================================
// Initialization
// ============================================

/**
 * Initialize app based on current page
 */
function initApp() {
  // Always init theme
  initTheme();

  // Get current page
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

  // Page-specific initialization
  switch (page) {
    case 'index.html':
    case '':
      initTabs();
      initDashboard();
      initQuickSearch();
      break;
    case 'search.html':
      initSearchResults();
      break;
    case 'doc.html':
      initDocDetail();
      break;
    case 'categorize.html':
      initCategoryDropdown();
      initAIAutoToggle();
      break;
    case 'assistant.html':
      renderVoiceCommands();
      break;
    case 'reminders.html':
      initReminders();
      break;
    case 'settings.html':
      initSettings();
      break;
  }
}

// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', initApp);

// Close modals on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Handle Escape key for modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(modal => {
      modal.classList.remove('active');
    });
    document.body.style.overflow = '';
  }
});

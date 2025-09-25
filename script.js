// Authentication navigation management
function updateAuthNavigation() {
    const authNav = document.getElementById('auth-nav');
    if (!authNav) return;

    if (currentUser) {
        // User is logged in - show user info and logout
        const firstName = currentUser.user_metadata?.first_name || currentUser.email.split('@')[0];
        const initials = firstName.charAt(0).toUpperCase() + (currentUser.user_metadata?.last_name?.charAt(0).toUpperCase() || '');
        
        authNav.innerHTML = `
            <div class="dropdown">
                <div class="auth-user" onclick="toggleUserDropdown()">
                    <div class="user-avatar">${initials}</div>
                    <span>Hi, ${firstName}</span>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="dropdown-menu" id="user-dropdown">
                    <a href="#profile" class="dropdown-item" data-section="profile">
                        <i class="fas fa-user"></i>
                        Profile
                    </a>
                    <a href="#settings" class="dropdown-item" data-section="settings">
                        <i class="fas fa-cog"></i>
                        Settings
                    </a>
                    <div class="dropdown-divider"></div>
                    <button class="dropdown-item" onclick="handleLogout()">
                        <i class="fas fa-sign-out-alt"></i>
                        Logout
                    </button>
                </div>
            </div>
        `;
    } else {
        // User is not logged in - show login/signup buttons
        authNav.innerHTML = `
            <a href="login.html" class="auth-btn-nav login">
                <i class="fas fa-sign-in-alt"></i>
                <span>Login</span>
            </a>
            <a href="signup.html" class="auth-btn-nav signup">
                <i class="fas fa-user-plus"></i>
                <span>Sign Up</span>
            </a>
        `;
    }
}

// Toggle user dropdown
function toggleUserDropdown() {
    const dropdown = document.getElementById('user-dropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Handle logout
async function handleLogout() {
    try {
        await signOut();
        currentUser = null;
        updateAuthNavigation();
        showNotification('Logged out successfully!', 'success');
    } catch (error) {
        console.error('Logout error:', error);
        showNotification('Error logging out. Please try again.', 'error');
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('user-dropdown');
    const authUser = document.querySelector('.auth-user');
    
    if (dropdown && !authUser?.contains(event.target)) {
        dropdown.classList.remove('show');
    }
});

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get navigation elements
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Handle navigation between sections
    function showSection(targetSection) {
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Remove active class from all nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Show target section
        const target = document.getElementById(targetSection);
        if (target) {
            target.classList.add('active');
        }

        // Add active class to corresponding nav link
        const activeLink = document.querySelector(`[data-section="${targetSection}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Close mobile menu if open
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }

    // Add click event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('data-section');
            showSection(targetSection);
            
            // Update URL hash
            window.location.hash = targetSection;
        });
    });

    // Handle mobile hamburger menu
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Animate hamburger bars
        const bars = hamburger.querySelectorAll('.bar');
        if (hamburger.classList.contains('active')) {
            bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Handle initial page load with hash
    function handleInitialLoad() {
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById(hash)) {
            showSection(hash);
        } else {
            showSection('dashboard'); // Default to dashboard
        }
    }

    // Handle browser back/forward buttons
    window.addEventListener('hashchange', function() {
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById(hash)) {
            showSection(hash);
        }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            
            // Reset hamburger bars
            const bars = hamburger.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Initialize the app
    handleInitialLoad();

    // Add smooth scrolling for better UX
    document.documentElement.style.scrollBehavior = 'smooth';

    // Add some interactive functionality to buttons (placeholder for future features)
    
    // Quote Library Functionality
    let currentQuotes = [];
    let displayedQuotes = [];
    let quotesPerPage = 12;
    let currentPage = 1;
    let currentCategory = 'all';
    let savedQuotes = JSON.parse(localStorage.getItem('savedQuotes')) || [];

    // Initialize quotes when page loads
    function initializeQuotes() {
        if (typeof getAllQuotes === 'function') {
            currentQuotes = getAllQuotes();
            displayedQuotes = currentQuotes.slice(0, quotesPerPage);
            renderQuotes();
            updateLoadMoreButton();
        }
    }

    // Render quotes to the DOM
    function renderQuotes() {
        const quotesContainer = document.getElementById('quotes-container');
        if (!quotesContainer) return;

        quotesContainer.innerHTML = '';
        
        displayedQuotes.forEach(quote => {
            const quoteCard = createQuoteCard(quote);
            quotesContainer.appendChild(quoteCard);
        });

        // Re-add animation to new cards
        const newCards = quotesContainer.querySelectorAll('.quote-card');
        newCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }

    // Create a quote card element
    function createQuoteCard(quote) {
        const card = document.createElement('div');
        card.className = 'quote-card';
        card.setAttribute('data-quote-id', quote.id);

        const isSaved = savedQuotes.some(saved => saved.id === quote.id);
        
        card.innerHTML = `
            <div class="quote-text">"${quote.text}"</div>
            <div class="quote-author">- ${quote.author}</div>
            <div class="quote-category">${quote.category.charAt(0).toUpperCase() + quote.category.slice(1)}</div>
            <div class="quote-actions">
                <button class="action-btn heart-btn ${isSaved ? 'saved' : ''}" data-action="save" title="Save Quote">
                    <i class="fas fa-heart"></i>
                </button>
                <button class="action-btn" data-action="share" title="Share Quote">
                    <i class="fas fa-share"></i>
                </button>
                <button class="action-btn" data-action="copy" title="Copy Quote">
                    <i class="fas fa-copy"></i>
                </button>
            </div>
        `;

        // Add event listeners to action buttons
        const actionBtns = card.querySelectorAll('.action-btn');
        actionBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                handleQuoteAction(this.getAttribute('data-action'), quote);
            });
        });

        return card;
    }

    // Handle quote actions (save, share, copy)
    function handleQuoteAction(action, quote) {
        switch(action) {
            case 'save':
                toggleSaveQuote(quote);
                break;
            case 'share':
                shareQuote(quote);
                break;
            case 'copy':
                copyQuote(quote);
                break;
        }
    }

    // Toggle save/unsave quote
    function toggleSaveQuote(quote) {
        const existingIndex = savedQuotes.findIndex(saved => saved.id === quote.id);
        
        if (existingIndex > -1) {
            // Remove from saved quotes
            savedQuotes.splice(existingIndex, 1);
            showNotification('Quote removed from favorites', 'info');
        } else {
            // Add to saved quotes
            savedQuotes.push(quote);
            showNotification('Quote saved to favorites!', 'success');
        }
        
        // Update localStorage
        localStorage.setItem('savedQuotes', JSON.stringify(savedQuotes));
        
        // Update UI
        updateSaveButtons();
        updateDashboardStats();
        
        // Update collections display if collections are initialized
        if (typeof updateCollectionsDisplay === 'function') {
            updateCollectionsDisplay();
        }
    }

    // Update save button states
    function updateSaveButtons() {
        const heartBtns = document.querySelectorAll('.heart-btn');
        heartBtns.forEach(btn => {
            const quoteCard = btn.closest('.quote-card');
            const quoteId = parseInt(quoteCard.getAttribute('data-quote-id'));
            const isSaved = savedQuotes.some(saved => saved.id === quoteId);
            
            if (isSaved) {
                btn.classList.add('saved');
                btn.style.color = '#e74c3c';
            } else {
                btn.classList.remove('saved');
                btn.style.color = '#666';
            }
        });
    }

    // Share quote functionality
    function shareQuote(quote) {
        if (navigator.share) {
            navigator.share({
                title: 'Motivational Quote',
                text: `"${quote.text}" - ${quote.author}`,
                url: window.location.href
            });
        } else {
            // Fallback: copy to clipboard
            copyQuote(quote);
            showNotification('Quote copied to clipboard for sharing!', 'info');
        }
    }

    // Copy quote to clipboard
    function copyQuote(quote) {
        const text = `"${quote.text}" - ${quote.author}`;
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Quote copied to clipboard!', 'success');
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showNotification('Quote copied to clipboard!', 'success');
        });
    }

    // Search functionality
    const searchBtn = document.querySelector('.search-btn');
    const searchInput = document.querySelector('.search-input');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            performSearch();
        });

        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });

        searchInput.addEventListener('input', function() {
            if (this.value.trim() === '') {
                resetToCategory();
            }
        });
    }

    function performSearch() {
        const query = searchInput.value.trim();
        if (query && typeof searchQuotes === 'function') {
            currentQuotes = searchQuotes(query);
            currentPage = 1;
            displayedQuotes = currentQuotes.slice(0, quotesPerPage);
            renderQuotes();
            updateLoadMoreButton();
            showNotification(`Found ${currentQuotes.length} quotes matching "${query}"`, 'info');
        }
    }

    function resetToCategory() {
        if (currentCategory === 'all') {
            currentQuotes = getAllQuotes();
        } else {
            currentQuotes = getQuotesByCategory(currentCategory);
        }
        currentPage = 1;
        displayedQuotes = currentQuotes.slice(0, quotesPerPage);
        renderQuotes();
        updateLoadMoreButton();
    }

    // Filter tabs functionality
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            currentCategory = category;
            
            // Clear search input
            if (searchInput) searchInput.value = '';
            
            // Filter quotes
            if (category === 'all') {
                currentQuotes = getAllQuotes();
            } else if (typeof getQuotesByCategory === 'function') {
                currentQuotes = getQuotesByCategory(category);
            }
            
            currentPage = 1;
            displayedQuotes = currentQuotes.slice(0, quotesPerPage);
            renderQuotes();
            updateLoadMoreButton();
            
            showNotification(`Showing ${currentQuotes.length} ${category === 'all' ? '' : category} quotes`, 'info');
        });
    });

    // Load more functionality
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            const startIndex = currentPage * quotesPerPage;
            const endIndex = startIndex + quotesPerPage;
            const newQuotes = currentQuotes.slice(startIndex, endIndex);
            
            displayedQuotes = [...displayedQuotes, ...newQuotes];
            currentPage++;
            
            // Render only new quotes
            const quotesContainer = document.getElementById('quotes-container');
            newQuotes.forEach(quote => {
                const quoteCard = createQuoteCard(quote);
                quotesContainer.appendChild(quoteCard);
            });
            
            updateLoadMoreButton();
            
            // Animate new cards
            const newCards = quotesContainer.querySelectorAll('.quote-card:nth-last-child(-n+' + newQuotes.length + ')');
            newCards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    card.style.transition = 'all 0.6s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 50);
            });
        });
    }

    function updateLoadMoreButton() {
        if (loadMoreBtn) {
            const hasMore = displayedQuotes.length < currentQuotes.length;
            loadMoreBtn.style.display = hasMore ? 'block' : 'none';
            
            if (hasMore) {
                const remaining = currentQuotes.length - displayedQuotes.length;
                loadMoreBtn.textContent = `Load More (${remaining} remaining)`;
            }
        }
    }

    // Update dashboard stats
    function updateDashboardStats() {
        const favoritesCard = document.querySelector('.dashboard-card:nth-child(3) p');
        if (favoritesCard) {
            favoritesCard.textContent = `${savedQuotes.length} quotes in your favorites`;
        }
    }

    // Show notification
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '12px 20px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '10000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            maxWidth: '300px',
            wordWrap: 'break-word'
        });
        
        // Set background color based on type
        switch(type) {
            case 'success':
                notification.style.background = '#27ae60';
                break;
            case 'error':
                notification.style.background = '#e74c3c';
                break;
            case 'info':
            default:
                notification.style.background = '#667eea';
                break;
        }
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Initialize quotes when the page loads
    setTimeout(initializeQuotes, 100);

    // Customization Modal Variables
    let currentQuoteForCustomization = null;
    let currentCustomization = {
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        backgroundImage: null,
        fontFamily: "'Inter', sans-serif",
        fontSize: 18,
        textColor: '#333333',
        textAlign: 'center',
        theme: 'modern',
        selectedCollection: 'favorites'
    };

    // Customization Modal Functions
    function initializeCustomizationModal() {
        const modal = document.getElementById('customization-modal');
        const closeBtn = document.getElementById('close-modal');
        const cancelBtn = document.getElementById('cancel-customization');
        const saveBtn = document.getElementById('save-customized-quote');
        
        // Close modal events
        closeBtn.addEventListener('click', closeCustomizationModal);
        cancelBtn.addEventListener('click', closeCustomizationModal);
        
        // Click outside to close
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeCustomizationModal();
            }
        });
        
        // Save customized quote
        saveBtn.addEventListener('click', saveCustomizedQuote);
        
        // Setup tabs
        setupCustomizationTabs();
        
        // Setup customization controls
        setupBackgroundControls();
        setupTypographyControls();
        setupThemeControls();
        setupCollectionControls();
    }

    function openCustomizationModal(quote) {
        currentQuoteForCustomization = quote;
        const modal = document.getElementById('customization-modal');
        
        // Update preview with quote
        updateQuotePreview();
        
        // Reset customization to defaults
        resetCustomization();
        
        // Update collections list
        updateCollectionsList();
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCustomizationModal() {
        const modal = document.getElementById('customization-modal');
        modal.classList.remove('active');
        document.body.style.overflow = '';
        currentQuoteForCustomization = null;
    }

    function setupCustomizationTabs() {
        const tabs = document.querySelectorAll('.custom-tab');
        const tabContents = document.querySelectorAll('.custom-tab-content');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetTab = tab.dataset.tab;
                
                // Remove active class from all tabs and contents
                tabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked tab and corresponding content
                tab.classList.add('active');
                document.getElementById(`${targetTab}-tab`).classList.add('active');
            });
        });
    }

    function setupBackgroundControls() {
        // Color options
        const colorOptions = document.querySelectorAll('.color-option');
        colorOptions.forEach(option => {
            option.addEventListener('click', () => {
                colorOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                
                currentCustomization.background = option.dataset.bg;
                currentCustomization.backgroundImage = null;
                updateQuotePreview();
            });
        });
        
        // Image options
        const imageOptions = document.querySelectorAll('.image-option');
        imageOptions.forEach(option => {
            option.addEventListener('click', () => {
                imageOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                
                currentCustomization.backgroundImage = option.dataset.bgImage;
                updateQuotePreview();
            });
        });
    }

    function setupTypographyControls() {
        // Font family
        const fontSelect = document.getElementById('font-family-select');
        fontSelect.addEventListener('change', () => {
            currentCustomization.fontFamily = fontSelect.value;
            updateQuotePreview();
        });
        
        // Font size
        const fontSizeSlider = document.getElementById('font-size-slider');
        const fontSizeValue = document.getElementById('font-size-value');
        
        fontSizeSlider.addEventListener('input', () => {
            currentCustomization.fontSize = parseInt(fontSizeSlider.value);
            fontSizeValue.textContent = `${currentCustomization.fontSize}px`;
            updateQuotePreview();
        });
        
        // Text color
        const textColorOptions = document.querySelectorAll('.text-color-option');
        textColorOptions.forEach(option => {
            option.addEventListener('click', () => {
                textColorOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                
                currentCustomization.textColor = option.dataset.color;
                updateQuotePreview();
            });
        });
        
        // Text alignment
        const alignBtns = document.querySelectorAll('.align-btn');
        alignBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                alignBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                currentCustomization.textAlign = btn.dataset.align;
                updateQuotePreview();
            });
        });
    }

    function setupThemeControls() {
        const themeOptions = document.querySelectorAll('.theme-option');
        themeOptions.forEach(option => {
            option.addEventListener('click', () => {
                themeOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                
                currentCustomization.theme = option.dataset.theme;
                applyThemeToPreview();
            });
        });
    }

    function setupCollectionControls() {
        // Create new collection
        const createBtn = document.getElementById('create-collection-btn');
        const newCollectionInput = document.getElementById('new-collection-name');
        
        createBtn.addEventListener('click', () => {
            const collectionName = newCollectionInput.value.trim();
            if (collectionName) {
                createNewCollection(collectionName);
                newCollectionInput.value = '';
            }
        });
        
        newCollectionInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                createBtn.click();
            }
        });
    }

    function updateQuotePreview() {
        if (!currentQuoteForCustomization) return;
        
        const preview = document.getElementById('quote-preview');
        const previewText = preview.querySelector('.quote-preview-text');
        const previewAuthor = preview.querySelector('.quote-preview-author');
        
        // Update content
        previewText.textContent = `"${currentQuoteForCustomization.text}"`;
        previewAuthor.textContent = `- ${currentQuoteForCustomization.author}`;
        
        // Apply styling
        const styles = {
            background: currentCustomization.backgroundImage || currentCustomization.background,
            fontFamily: currentCustomization.fontFamily,
            color: currentCustomization.textColor,
            textAlign: currentCustomization.textAlign
        };
        
        if (currentCustomization.backgroundImage) {
            styles.backgroundImage = currentCustomization.backgroundImage;
            styles.backgroundSize = 'cover';
            styles.backgroundPosition = 'center';
        }
        
        Object.assign(preview.style, styles);
        
        previewText.style.fontSize = `${currentCustomization.fontSize}px`;
        previewAuthor.style.fontSize = `${Math.max(12, currentCustomization.fontSize - 4)}px`;
    }

    function applyThemeToPreview() {
        const preview = document.getElementById('quote-preview');
        const theme = currentCustomization.theme;
        
        // Remove all theme classes
        preview.className = 'quote-preview-card';
        
        // Apply theme-specific styles
        switch (theme) {
            case 'modern':
                currentCustomization.background = 'linear-gradient(135deg, #667eea, #764ba2)';
                currentCustomization.textColor = '#ffffff';
                currentCustomization.backgroundImage = null;
                break;
            case 'classic':
                currentCustomization.background = '#f8f9fa';
                currentCustomization.textColor = '#333333';
                currentCustomization.backgroundImage = null;
                preview.style.border = '2px solid #ddd';
                break;
            case 'elegant':
                currentCustomization.background = 'linear-gradient(135deg, #2c3e50, #34495e)';
                currentCustomization.textColor = '#ecf0f1';
                currentCustomization.backgroundImage = null;
                break;
            case 'minimal':
                currentCustomization.background = '#ffffff';
                currentCustomization.textColor = '#333333';
                currentCustomization.backgroundImage = null;
                preview.style.border = '1px solid #eee';
                break;
            case 'bold':
                currentCustomization.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
                currentCustomization.textColor = '#ffffff';
                currentCustomization.backgroundImage = null;
                break;
            case 'artistic':
                currentCustomization.background = 'linear-gradient(135deg, #8e44ad, #9b59b6)';
                currentCustomization.textColor = '#ffffff';
                currentCustomization.backgroundImage = null;
                break;
        }
        
        updateQuotePreview();
    }

    function resetCustomization() {
        currentCustomization = {
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            backgroundImage: null,
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            textColor: '#333333',
            textAlign: 'center',
            theme: 'modern',
            selectedCollection: 'favorites'
        };
        
        // Reset UI controls
        document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('active'));
        document.querySelectorAll('.image-option').forEach(opt => opt.classList.remove('active'));
        document.querySelectorAll('.text-color-option').forEach(opt => opt.classList.remove('active'));
        document.querySelectorAll('.align-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.theme-option').forEach(opt => opt.classList.remove('active'));
        
        // Set defaults
        const defaultColorOption = document.querySelector('.color-option[data-bg="linear-gradient(135deg, #667eea, #764ba2)"]');
        if (defaultColorOption) defaultColorOption.classList.add('active');
        
        const defaultTextColorOption = document.querySelector('.text-color-option[data-color="#333333"]');
        if (defaultTextColorOption) defaultTextColorOption.classList.add('active');
        
        const defaultAlignBtn = document.querySelector('.align-btn[data-align="center"]');
        if (defaultAlignBtn) defaultAlignBtn.classList.add('active');
        
        const defaultThemeOption = document.querySelector('.theme-option[data-theme="modern"]');
        if (defaultThemeOption) defaultThemeOption.classList.add('active');
        
        const fontSelect = document.getElementById('font-family-select');
        if (fontSelect) fontSelect.value = "'Inter', sans-serif";
        
        const fontSizeSlider = document.getElementById('font-size-slider');
        if (fontSizeSlider) fontSizeSlider.value = 18;
        
        const fontSizeValue = document.getElementById('font-size-value');
        if (fontSizeValue) fontSizeValue.textContent = '18px';
    }

    function updateCollectionsList() {
        const collectionsList = document.getElementById('existing-collections-list');
        if (!collectionsList) return;
        
        const collections = getCollections();
        
        collectionsList.innerHTML = '';
        
        // Add favorites
        const favoritesItem = createCollectionListItem('favorites', 'My Favorites', 'fas fa-heart', savedQuotes.length);
        collectionsList.appendChild(favoritesItem);
        
        // Add custom collections
        Object.keys(collections).forEach(collectionId => {
            if (collectionId !== 'favorites') {
                const collection = collections[collectionId];
                const item = createCollectionListItem(collectionId, collection.name, 'fas fa-folder', collection.quotes.length);
                collectionsList.appendChild(item);
            }
        });
    }

    function createCollectionListItem(id, name, iconClass, count) {
        const item = document.createElement('div');
        item.className = 'collection-item';
        item.dataset.collection = id;
        
        if (id === currentCustomization.selectedCollection) {
            item.classList.add('active');
        }
        
        item.innerHTML = `
            <i class="${iconClass}"></i>
            <span>${name}</span>
            <span class="collection-count">${count} quotes</span>
        `;
        
        item.addEventListener('click', () => {
            document.querySelectorAll('.collection-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            currentCustomization.selectedCollection = id;
        });
        
        return item;
    }

    function createNewCollection(name) {
        const collections = getCollections();
        const collectionId = 'collection_' + Date.now();
        
        collections[collectionId] = {
            name: name,
            quotes: [],
            createdAt: new Date().toISOString()
        };
        
        localStorage.setItem('quoteCollections', JSON.stringify(collections));
        updateCollectionsList();
        
        // Select the new collection
        currentCustomization.selectedCollection = collectionId;
        const newCollectionItem = document.querySelector(`[data-collection="${collectionId}"]`);
        if (newCollectionItem) newCollectionItem.classList.add('active');
        
        showNotification(`Collection "${name}" created successfully!`);
    }

    function saveCustomizedQuote() {
        if (!currentQuoteForCustomization) return;
        
        const customizedQuote = {
            ...currentQuoteForCustomization,
            customization: { ...currentCustomization },
            customizedAt: new Date().toISOString(),
            id: 'custom_' + Date.now()
        };
        
        const collections = getCollections();
        const targetCollection = currentCustomization.selectedCollection;
        
        if (targetCollection === 'favorites') {
            // Add to favorites with customization
            savedQuotes.push(customizedQuote);
            localStorage.setItem('savedQuotes', JSON.stringify(savedQuotes));
        } else {
            // Add to custom collection
            if (!collections[targetCollection]) {
                collections[targetCollection] = { name: 'Unknown', quotes: [] };
            }
            collections[targetCollection].quotes.push(customizedQuote);
            localStorage.setItem('quoteCollections', JSON.stringify(collections));
        }
        
        // Update collections display if initialized
        if (typeof updateCollectionsDisplay === 'function') {
            updateCollectionsDisplay();
        }
        
        showNotification('Customized quote saved successfully!');
        closeCustomizationModal();
    }

    function getCollections() {
        return JSON.parse(localStorage.getItem('quoteCollections') || '{}');
    }

    // Initialize customization modal
    setTimeout(initializeCustomizationModal, 200);

    // Collections functionality
    function initializeCollections() {
        updateCollectionsDisplay();
        setupCollectionTabs();
    }

    function setupCollectionTabs() {
        const collectionTabs = document.querySelectorAll('.collection-tab');
        collectionTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const targetView = this.getAttribute('data-view');
                switchCollectionView(targetView);
            });
        });
    }

    function switchCollectionView(view) {
        // Update tab states
        const tabs = document.querySelectorAll('.collection-tab');
        tabs.forEach(tab => {
            if (tab.getAttribute('data-view') === view) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });

        // Update content visibility
        const contents = document.querySelectorAll('.collection-content');
        contents.forEach(content => {
            content.classList.remove('active');
        });

        const targetContent = document.getElementById(`${view}-view`);
        if (targetContent) {
            targetContent.classList.add('active');
        }

        // Update content based on view
        if (view === 'favorites') {
            updateFavoritesView();
        } else if (view === 'categories') {
            updateCategoriesView();
        }
    }

    function updateCollectionsDisplay() {
        updateFavoritesView();
        updateCategoriesView();
    }

    function updateFavoritesView() {
        const container = document.getElementById('saved-quotes-container');
        const countElement = document.getElementById('favorites-count');
        
        if (!container || !countElement) return;

        // Update count
        countElement.textContent = `${savedQuotes.length} quotes saved`;

        if (savedQuotes.length === 0) {
            // Show empty state
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-heart"></i>
                    <h3>No favorites yet</h3>
                    <p>Start saving quotes from the Quote Finder to see them here!</p>
                    <button class="btn-primary" onclick="showSection('quote-finder')">
                        <i class="fas fa-search"></i>
                        Discover Quotes
                    </button>
                </div>
            `;
        } else {
            // Show saved quotes
            container.innerHTML = '';
            container.className = 'quotes-grid';
            
            savedQuotes.forEach(quote => {
                const quoteCard = createSavedQuoteCard(quote);
                container.appendChild(quoteCard);
            });
        }
    }

    function createSavedQuoteCard(quote) {
        const card = document.createElement('div');
        card.className = 'quote-card saved-quote';
        card.setAttribute('data-quote-id', quote.id);

        // Apply customization if it exists
        if (quote.customization) {
            const customization = quote.customization;
            
            // Apply background
            if (customization.backgroundImage) {
                card.style.backgroundImage = customization.backgroundImage;
                card.style.backgroundSize = 'cover';
                card.style.backgroundPosition = 'center';
            } else {
                card.style.background = customization.background;
            }
            
            // Apply typography
            card.style.fontFamily = customization.fontFamily;
            card.style.color = customization.textColor;
            card.style.textAlign = customization.textAlign;
            
            // Apply theme-specific styles
            if (customization.theme === 'classic') {
                card.style.border = '2px solid #ddd';
            } else if (customization.theme === 'minimal') {
                card.style.border = '1px solid #eee';
            }
            
            // Add customized indicator
            card.classList.add('customized-quote');
        }

        card.innerHTML = `
            <div class="quote-text" style="${quote.customization ? `font-size: ${quote.customization.fontSize}px;` : ''}">"${quote.text}"</div>
            <div class="quote-author" style="${quote.customization ? `font-size: ${Math.max(12, quote.customization.fontSize - 4)}px;` : ''}">- ${quote.author}</div>
            <div class="quote-category">${quote.category.charAt(0).toUpperCase() + quote.category.slice(1)}</div>
            ${quote.customization ? '<div class="customized-badge"><i class="fas fa-palette"></i> Customized</div>' : ''}
            <div class="quote-actions">
                <button class="action-btn heart-btn saved" data-action="remove" title="Remove from Favorites">
                    <i class="fas fa-heart"></i>
                </button>
                <button class="action-btn" data-action="share" title="Share Quote">
                    <i class="fas fa-share"></i>
                </button>
                <button class="action-btn" data-action="copy" title="Copy Quote">
                    <i class="fas fa-copy"></i>
                </button>
                ${quote.customization ? '<button class="action-btn" data-action="edit" title="Edit Customization"><i class="fas fa-edit"></i></button>' : ''}
            </div>
        `;

        // Add event listeners to action buttons
        const actionBtns = card.querySelectorAll('.action-btn');
        actionBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const action = this.getAttribute('data-action');
                if (action === 'remove') {
                    removeSavedQuote(quote);
                } else if (action === 'edit') {
                    openCustomizationModal(quote);
                } else {
                    handleQuoteAction(action, quote);
                }
            });
        });

        return card;
    }

    function removeSavedQuote(quote) {
        const index = savedQuotes.findIndex(saved => saved.id === quote.id);
        if (index > -1) {
            savedQuotes.splice(index, 1);
            localStorage.setItem('savedQuotes', JSON.stringify(savedQuotes));
            updateCollectionsDisplay();
            updateSaveButtons();
            updateDashboardStats();
            showNotification('Quote removed from favorites', 'info');
        }
    }

    function updateCategoriesView() {
        const container = document.getElementById('category-collections-container');
        if (!container) return;

        if (savedQuotes.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-folder-open"></i>
                    <h3>No categories yet</h3>
                    <p>Save some quotes to see them organized by category!</p>
                </div>
            `;
            return;
        }

        // Group quotes by category
        const quotesByCategory = {};
        savedQuotes.forEach(quote => {
            if (!quotesByCategory[quote.category]) {
                quotesByCategory[quote.category] = [];
            }
            quotesByCategory[quote.category].push(quote);
        });

        // Create category cards
        container.innerHTML = '';
        Object.keys(quotesByCategory).forEach(category => {
            const quotes = quotesByCategory[category];
            const categoryCard = createCategoryCard(category, quotes);
            container.appendChild(categoryCard);
        });
    }

    function createCategoryCard(category, quotes) {
        const card = document.createElement('div');
        card.className = 'collection-card category-card';
        
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        
        card.innerHTML = `
            <div class="collection-header">
                <h3>${category.charAt(0).toUpperCase() + category.slice(1)}</h3>
                <div class="collection-menu">
                    <i class="fas fa-ellipsis-v"></i>
                </div>
            </div>
            <div class="collection-preview">
                <p>"${randomQuote.text.length > 80 ? randomQuote.text.substring(0, 80) + '...' : randomQuote.text}"</p>
                <span>- ${randomQuote.author}</span>
            </div>
            <div class="collection-stats">
                <span><i class="fas fa-quote-left"></i> ${quotes.length} quote${quotes.length !== 1 ? 's' : ''}</span>
                <span><i class="fas fa-heart"></i> Favorites</span>
            </div>
        `;

        card.addEventListener('click', function() {
            showCategoryQuotes(category, quotes);
        });

        return card;
    }

    function showCategoryQuotes(category, quotes) {
        // This could open a modal or navigate to a detailed view
        // For now, we'll show a simple alert with the count
        showNotification(`${category.charAt(0).toUpperCase() + category.slice(1)}: ${quotes.length} saved quotes`, 'info');
    }

    // Edit customized quote function
    function editCustomizedQuote(quoteId) {
        const savedQuotes = getSavedQuotes();
        const quote = savedQuotes.find(q => q.id === quoteId);
        if (quote) {
            openCustomizationModal(quote);
        }
    }

    // Initialize collections when page loads
    setTimeout(initializeCollections, 150);

    // Quote action buttons
    const actionBtns = document.querySelectorAll('.action-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const action = icon.classList.contains('fa-heart') ? 'like' : 
                          icon.classList.contains('fa-bookmark') ? 'save' : 'share';
            
            // Add visual feedback
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            console.log(`Quote ${action} action triggered`);
            // TODO: Implement actual quote actions
        });
    });

    // Collection menu functionality
    const collectionMenus = document.querySelectorAll('.collection-menu');
    collectionMenus.forEach(menu => {
        menu.addEventListener('click', function() {
            console.log('Collection menu clicked');
            // TODO: Implement collection menu dropdown
            alert('Collection menu functionality will be implemented soon!');
        });
    });

    // Create new collection button
    const createCollectionBtn = document.querySelector('.collections-header .btn-primary');
    if (createCollectionBtn) {
        createCollectionBtn.addEventListener('click', function() {
            console.log('Create new collection clicked');
            // TODO: Implement create collection modal
            alert('Create collection functionality will be implemented soon!');
        });
    }

    // Profile edit button
    const editProfileBtn = document.querySelector('.profile-card .btn-secondary');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', function() {
            console.log('Edit profile clicked');
            // TODO: Implement edit profile modal
            alert('Edit profile functionality will be implemented soon!');
        });
    }

    // Theme selector
    const themeSelect = document.querySelector('.theme-select');
    if (themeSelect) {
        themeSelect.addEventListener('change', function() {
            const selectedTheme = this.value;
            console.log('Theme changed to:', selectedTheme);
            // TODO: Implement theme switching
            alert(`Theme switching to "${selectedTheme}" will be implemented soon!`);
        });
    }

    // Toggle switches
    const toggleSwitches = document.querySelectorAll('.toggle-switch input');
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const setting = this.id;
            const isEnabled = this.checked;
            console.log(`${setting} setting:`, isEnabled ? 'enabled' : 'disabled');
            // TODO: Implement settings persistence
        });
    });

    // Add loading animation for cards
    const cards = document.querySelectorAll('.dashboard-card, .quote-card, .collection-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Add parallax effect to background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.body;
        const speed = scrolled * 0.5;
        
        if (parallax) {
            parallax.style.backgroundPosition = `center ${speed}px`;
        }
    });

    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.section-header, .dashboard-grid, .search-container, .collections-grid, .profile-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease';
        observer.observe(el);
    });

    // Initialize books section functionality
    setupLoadMoreButton();
    
    // Add event listener to books navigation link
    const booksNavLink = document.querySelector('a[href="#books"]');
    if (booksNavLink) {
        booksNavLink.addEventListener('click', () => {
            setTimeout(initializeBooksSection, 200);
        });
    }
    
    // Initialize books section if we're already on the books page
    if (window.location.hash === '#books') {
        setTimeout(initializeBooksSection, 200);
    }

    // Initialize authentication
    if (typeof window.initializeAuth === 'function') {
        window.initializeAuth((user) => {
            currentUser = user;
            updateAuthNavigation();
        });
    } else {
        // Fallback if auth not loaded yet
        setTimeout(() => {
            if (typeof window.initializeAuth === 'function') {
                window.initializeAuth((user) => {
                    currentUser = user;
                    updateAuthNavigation();
                });
            }
        }, 100);
    }

    console.log('Motivational Quote App initialized successfully!');
});

// Books functionality
let currentBooks = [];
let displayedBooks = [];
let booksPerPage = 12;
let currentPage = 1;
let userInterests = JSON.parse(localStorage.getItem('userInterests')) || [];

// Initialize Books section
function initializeBooksSection() {
    setupBookFilters();
    setupBookSearch();
    setupInterestsModal();
    loadBooks();
    
    // Show recommendations if user has interests
    if (userInterests.length > 0) {
        showPersonalizedRecommendations();
    } else {
        // Show interest selection modal for new users
        setTimeout(() => {
            const modal = document.getElementById('interests-modal');
            if (modal) modal.style.display = 'flex';
        }, 1000);
    }
}

// Setup book category filters
function setupBookFilters() {
    const filterTabs = document.querySelectorAll('.book-filter-tab');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');
            
            const category = tab.dataset.category;
            filterBooks(category);
        });
    });
}

// Setup book search functionality
function setupBookSearch() {
    const searchInput = document.getElementById('book-search');
    const clearButton = document.querySelector('.clear-search');
    
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleBookSearch, 300));
        
        // Show/hide clear button
        searchInput.addEventListener('input', () => {
            if (clearButton) {
                clearButton.style.display = searchInput.value ? 'block' : 'none';
            }
        });
    }
    
    if (clearButton) {
        clearButton.addEventListener('click', clearBookSearch);
    }
}

// Handle book search
function handleBookSearch() {
    const searchInput = document.getElementById('book-search');
    const activeTab = document.querySelector('.book-filter-tab.active');
    
    if (!searchInput || !activeTab) return;
    
    const query = searchInput.value;
    const activeCategory = activeTab.dataset.category;
    
    if (query.trim()) {
        currentBooks = searchBooks(query);
    } else {
        currentBooks = activeCategory === 'all' ? getAllBooks() : getBooksByCategory(activeCategory);
    }
    
    displayBooks();
}

// Clear book search
function clearBookSearch() {
    const searchInput = document.getElementById('book-search');
    const clearButton = document.querySelector('.clear-search');
    const activeTab = document.querySelector('.book-filter-tab.active');
    
    if (searchInput) searchInput.value = '';
    if (clearButton) clearButton.style.display = 'none';
    
    if (activeTab) {
        const activeCategory = activeTab.dataset.category;
        currentBooks = activeCategory === 'all' ? getAllBooks() : getBooksByCategory(activeCategory);
        displayBooks();
    }
}

// Filter books by category
function filterBooks(category) {
    const searchInput = document.getElementById('book-search');
    const searchQuery = searchInput ? searchInput.value : '';
    
    if (searchQuery.trim()) {
        // If there's a search query, search within the category
        currentBooks = searchBooks(searchQuery, category === 'all' ? null : category);
    } else {
        // No search query, just filter by category
        currentBooks = category === 'all' ? getAllBooks() : getBooksByCategory(category);
    }
    
    displayBooks();
}

// Load and display books
function loadBooks() {
    if (typeof getAllBooks === 'function') {
        currentBooks = getAllBooks();
        displayBooks();
    }
}

// Display books in the grid
function displayBooks() {
    const booksGrid = document.getElementById('books-grid');
    const booksCount = document.getElementById('books-count');
    const loadMoreBtn = document.getElementById('load-more-books');
    
    if (!booksGrid) return;
    
    // Update books count
    if (booksCount) {
        booksCount.textContent = `${currentBooks.length} books found`;
    }
    
    // Calculate books to show
    const booksToShow = currentBooks.slice(0, currentPage * booksPerPage);
    displayedBooks = booksToShow;
    
    // Clear and populate grid
    booksGrid.innerHTML = '';
    booksToShow.forEach(book => {
        const bookCard = createBookCard(book);
        booksGrid.appendChild(bookCard);
    });
    
    // Show/hide load more button
    if (loadMoreBtn) {
        loadMoreBtn.style.display = currentBooks.length > booksToShow.length ? 'block' : 'none';
    }
}

// Create book card element
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    
    const stars = '★'.repeat(Math.floor(book.rating)) + '☆'.repeat(5 - Math.floor(book.rating));
    
    card.innerHTML = `
        <div class="book-category">${book.category}</div>
        <div class="book-header">
            <div class="book-image">
                <i class="fas fa-book"></i>
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <div class="book-meta">
                    <span class="book-rating">
                        <span>${stars}</span>
                        <span>${book.rating}</span>
                    </span>
                    <span>${book.year}</span>
                    <span>${book.pages} pages</span>
                </div>
            </div>
        </div>
        <p class="book-summary">${book.summary}</p>
        <div class="book-tags">
            ${book.tags.map(tag => `<span class="book-tag">${tag}</span>`).join('')}
        </div>
        <div class="book-actions">
            <button class="book-btn primary" onclick="viewBookDetails('${book.id}')">
                <i class="fas fa-eye"></i>
                View Details
            </button>
            <button class="book-btn secondary" onclick="addToReadingList('${book.id}')">
                <i class="fas fa-bookmark"></i>
                Save
            </button>
        </div>
    `;
    
    return card;
}

// Setup interests modal
function setupInterestsModal() {
    const modal = document.getElementById('interests-modal');
    const saveBtn = document.getElementById('save-interests');
    const skipBtn = document.getElementById('skip-interests');
    const interestTags = document.querySelectorAll('.interest-tag');
    
    if (!modal) return;
    
    // Handle interest selection
    interestTags.forEach(tag => {
        tag.addEventListener('click', () => {
            tag.classList.toggle('selected');
        });
    });
    
    // Save interests
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            const selectedInterests = Array.from(document.querySelectorAll('.interest-tag.selected'))
                .map(tag => tag.dataset.interest);
            
            userInterests = selectedInterests;
            localStorage.setItem('userInterests', JSON.stringify(userInterests));
            
            modal.style.display = 'none';
            showPersonalizedRecommendations();
            showNotification('Interests saved! Showing personalized recommendations.', 'success');
        });
    }
    
    // Skip interests
    if (skipBtn) {
        skipBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Show personalized recommendations
function showPersonalizedRecommendations() {
    const recommendationsGrid = document.getElementById('recommendations-grid');
    const recommendationsSection = document.querySelector('.recommendations-section');
    
    if (!recommendationsGrid || !recommendationsSection) return;
    
    if (userInterests.length === 0) {
        recommendationsSection.style.display = 'none';
        return;
    }
    
    recommendationsSection.style.display = 'block';
    
    // Get recommendations based on user interests
    if (typeof getRecommendationsByInterests === 'function') {
        const recommendations = getRecommendationsByInterests(userInterests).slice(0, 3);
        
        recommendationsGrid.innerHTML = '';
        recommendations.forEach(book => {
            const bookCard = createBookCard(book);
            bookCard.classList.add('recommended');
            recommendationsGrid.appendChild(bookCard);
        });
    }
}

// View book details
function viewBookDetails(bookId) {
    const book = getAllBooks().find(b => b.id === bookId);
    if (!book) return;
    
    // Create and show book details modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    
    const stars = '★'.repeat(Math.floor(book.rating)) + '☆'.repeat(5 - Math.floor(book.rating));
    
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 600px;">
            <div class="modal-header">
                <h2><i class="fas fa-book"></i> ${book.title}</h2>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <div class="book-details">
                    <div class="book-header">
                        <div class="book-image" style="width: 120px; height: 180px;">
                            <i class="fas fa-book"></i>
                        </div>
                        <div class="book-info">
                            <h3 class="book-title">${book.title}</h3>
                            <p class="book-author">by ${book.author}</p>
                            <div class="book-meta">
                                <span class="book-rating">
                                    <span>${stars}</span>
                                    <span>${book.rating}</span>
                                </span>
                                <span>${book.year}</span>
                                <span>${book.pages} pages</span>
                            </div>
                            <div class="book-tags">
                                ${book.tags.map(tag => `<span class="book-tag">${tag}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                    <div class="book-description">
                        <h4>Description</h4>
                        <p>${book.description}</p>
                    </div>
                    <div class="book-summary">
                        <h4>Key Takeaways</h4>
                        <p>${book.summary}</p>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn secondary" onclick="this.closest('.modal').remove()">Close</button>
                <button class="btn primary" onclick="addToReadingList('${book.id}'); this.closest('.modal').remove();">
                    <i class="fas fa-bookmark"></i> Add to Reading List
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    modal.querySelector('.close-modal').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Add book to reading list
function addToReadingList(bookId) {
    const book = getAllBooks().find(b => b.id === bookId);
    if (!book) return;
    
    let readingList = JSON.parse(localStorage.getItem('readingList')) || [];
    
    // Check if book is already in reading list
    if (readingList.some(b => b.id === bookId)) {
        showNotification('Book is already in your reading list!', 'info');
        return;
    }
    
    readingList.push({
        id: book.id,
        title: book.title,
        author: book.author,
        category: book.category,
        addedAt: new Date().toISOString()
    });
    
    localStorage.setItem('readingList', JSON.stringify(readingList));
    showNotification(`"${book.title}" added to your reading list!`, 'success');
}

// Load more books
function loadMoreBooks() {
    currentPage++;
    displayBooks();
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize books section when books tab is clicked or page loads
function initializeBooksIfNeeded() {
    const booksSection = document.getElementById('books');
    if (booksSection && booksSection.classList.contains('active')) {
        setTimeout(initializeBooksSection, 100);
    }
}

// Setup load more button when DOM is ready
function setupLoadMoreButton() {
    const loadMoreBtn = document.getElementById('load-more-books');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreBooks);
    }
}

// Email Subscription Functionality
let emailSubscriptionData = null;

// Initialize email widget
function initializeEmailWidget() {
    loadEmailSubscriptionStatus();
    populateEmailCategories();
    setupEmailEventListeners();
}

// Load current subscription status
async function loadEmailSubscriptionStatus() {
    try {
        let subscription = await getEmailSubscription();
        
        // If no subscription found, try loading from user preferences
        if (!subscription && window.userPreferences) {
            try {
                const preferences = await window.userPreferences.getPreferences();
                if (preferences && preferences.emailSubscription) {
                    subscription = preferences.emailSubscription;
                    console.log('Loaded subscription from user preferences');
                }
            } catch (error) {
                console.error('Error loading from user preferences:', error);
            }
        }
        
        if (subscription) {
            emailSubscriptionData = subscription;
            updateEmailWidgetStatus(true);
            updateSubscriptionDisplay(subscription);
            
            // Start email scheduler if subscription is active
            if (subscription.active && window.resendConfig && window.resendConfig.startEmailScheduler) {
                try {
                    window.resendConfig.startEmailScheduler();
                    console.log('Email scheduler started on page load');
                } catch (error) {
                    console.error('Error starting email scheduler on page load:', error);
                }
            }
        } else {
            updateEmailWidgetStatus(false);
        }
    } catch (error) {
        console.error('Error loading email subscription:', error);
        updateEmailWidgetStatus(false);
    }
}

// Update email widget appearance based on subscription status
function updateEmailWidgetStatus(isSubscribed) {
    const widget = document.querySelector('.email-subscription-card');
    const setupBtn = document.getElementById('setup-email-btn');
    const widgetText = document.getElementById('email-subscription-status');
    
    if (!widget || !setupBtn || !widgetText) return;
    
    if (isSubscribed) {
        widget.classList.add('subscribed');
        setupBtn.innerHTML = '<i class="fas fa-cog"></i> Manage Subscription';
        widgetText.textContent = 'You\'re receiving daily motivational quotes! Click to manage your preferences.';
    } else {
        widget.classList.remove('subscribed');
        setupBtn.innerHTML = '<i class="fas fa-envelope"></i> Set Up Email Delivery';
        widgetText.textContent = 'Get motivational quotes delivered to your inbox. Personalize your experience!';
    }
}

// Populate categories in the email modal
function populateEmailCategories() {
    const categoriesGrid = document.getElementById('email-categories-grid');
    if (!categoriesGrid) return;
    
    const categories = getQuoteCategories();
    categoriesGrid.innerHTML = '';
    
    categories.forEach(category => {
        const categoryOption = document.createElement('div');
        categoryOption.className = 'category-option';
        categoryOption.innerHTML = `
            <input type="checkbox" id="email-cat-${category}" value="${category}">
            <label for="email-cat-${category}">${category}</label>
        `;
        
        categoryOption.addEventListener('click', (e) => {
            if (e.target.type !== 'checkbox') {
                const checkbox = categoryOption.querySelector('input[type="checkbox"]');
                checkbox.checked = !checkbox.checked;
            }
            categoryOption.classList.toggle('selected', categoryOption.querySelector('input').checked);
        });
        
        categoriesGrid.appendChild(categoryOption);
    });
}

// Setup email event listeners
function setupEmailEventListeners() {
    // Setup email button click
    const setupBtn = document.getElementById('setup-email-btn');
    if (setupBtn) {
        setupBtn.addEventListener('click', openEmailModal);
    }
    
    // Modal close events
    const modal = document.getElementById('email-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeEmailModal();
            }
        });
    }
    
    // Form validation
    const emailInput = document.getElementById('email-address');
    if (emailInput) {
        emailInput.addEventListener('input', validateEmailForm);
    }
}

// Open email preferences modal
function openEmailModal() {
    const modal = document.getElementById('email-modal');
    if (!modal) return;
    
    // Pre-fill form if subscription exists
    if (emailSubscriptionData) {
        populateEmailForm(emailSubscriptionData);
        showCurrentSubscription(true);
    } else {
        clearEmailForm();
        showCurrentSubscription(false);
    }
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Close email preferences modal
function closeEmailModal() {
    const modal = document.getElementById('email-modal');
    if (!modal) return;
    
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Populate form with existing subscription data
function populateEmailForm(subscription) {
    document.getElementById('email-address').value = subscription.email || '';
    document.getElementById('delivery-time').value = subscription.deliveryTime || '08:00';
    document.getElementById('user-name').value = subscription.userName || '';
    
    // Set frequency
    const frequencyRadio = document.querySelector(`input[name="frequency"][value="${subscription.frequency || 'daily'}"]`);
    if (frequencyRadio) frequencyRadio.checked = true;
    
    // Set categories
    const categories = subscription.categories || [];
    categories.forEach(category => {
        const checkbox = document.getElementById(`email-cat-${category}`);
        if (checkbox) {
            checkbox.checked = true;
            checkbox.closest('.category-option').classList.add('selected');
        }
    });
}

// Clear email form
function clearEmailForm() {
    document.getElementById('email-address').value = '';
    document.getElementById('delivery-time').value = '08:00';
    document.getElementById('user-name').value = '';
    
    // Clear frequency (default to daily)
    document.querySelector('input[name="frequency"][value="daily"]').checked = true;
    
    // Clear categories
    document.querySelectorAll('.category-option').forEach(option => {
        option.classList.remove('selected');
        option.querySelector('input').checked = false;
    });
}

// Show/hide current subscription section
function showCurrentSubscription(show) {
    const section = document.getElementById('current-subscription');
    const unsubscribeBtn = document.getElementById('unsubscribe-btn');
    
    if (section) section.style.display = show ? 'block' : 'none';
    if (unsubscribeBtn) unsubscribeBtn.style.display = show ? 'inline-flex' : 'none';
}

// Update subscription display in modal
function updateSubscriptionDisplay(subscription) {
    document.getElementById('subscription-status').textContent = subscription.active ? 'Active' : 'Inactive';
    document.getElementById('subscription-email').textContent = subscription.email || '-';
    document.getElementById('subscription-time').textContent = subscription.deliveryTime || '-';
    document.getElementById('subscription-last-sent').textContent = 
        subscription.lastSent ? new Date(subscription.lastSent).toLocaleDateString() : 'Never';
    
    // Add next send time information
    if (subscription.active && window.resendConfig && window.resendConfig.getNextSendTime) {
        try {
            const nextSendTime = window.resendConfig.getNextSendTime(subscription);
            const nextSendElement = document.getElementById('subscription-next-send');
            if (nextSendElement) {
                if (nextSendTime) {
                    nextSendElement.textContent = nextSendTime.toLocaleString();
                } else {
                    nextSendElement.textContent = 'Not scheduled';
                }
            }
        } catch (error) {
            console.error('Error calculating next send time:', error);
        }
    }
}

// Validate email form
function validateEmailForm() {
    const emailInput = document.getElementById('email-address');
    const saveBtn = document.getElementById('save-email-preferences');
    const testBtn = document.getElementById('test-email-btn');
    
    const isValid = emailInput.value && emailInput.checkValidity();
    
    if (saveBtn) saveBtn.disabled = !isValid;
    if (testBtn) testBtn.disabled = !isValid;
}

// Save email preferences
async function saveEmailPreferences() {
    const email = document.getElementById('email-address').value;
    const deliveryTime = document.getElementById('delivery-time').value;
    const userName = document.getElementById('user-name').value;
    const frequency = document.querySelector('input[name="frequency"]:checked').value;
    
    // Get selected categories
    const selectedCategories = Array.from(document.querySelectorAll('.category-option.selected input'))
        .map(input => input.value);
    
    if (!email) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    const subscriptionData = {
        email,
        deliveryTime,
        userName,
        frequency,
        categories: selectedCategories,
        active: true,
        createdAt: new Date().toISOString()
    };
    
    try {
        showNotification('Saving preferences...', 'info');
        
        const result = await saveEmailSubscription(subscriptionData);
        
        if (result.success) {
            emailSubscriptionData = subscriptionData;
            updateEmailWidgetStatus(true);
            updateSubscriptionDisplay(subscriptionData);
            showCurrentSubscription(true);
            
            // Save user preferences
            if (window.userPreferences) {
                try {
                    await window.userPreferences.savePreferences({
                        emailSubscription: subscriptionData,
                        lastUpdated: new Date().toISOString()
                    });
                    console.log('User preferences saved successfully');
                } catch (error) {
                    console.error('Error saving user preferences:', error);
                }
            }
            
            // Start email scheduler if available
            if (window.resendConfig && window.resendConfig.startEmailScheduler) {
                try {
                    window.resendConfig.startEmailScheduler();
                    console.log('Email scheduler started successfully');
                } catch (error) {
                    console.error('Error starting email scheduler:', error);
                }
            }
            
            showNotification('Email preferences saved successfully!', 'success');
        } else {
            throw new Error(result.error || 'Failed to save preferences');
        }
    } catch (error) {
        console.error('Error saving email preferences:', error);
        showNotification('Failed to save preferences. Please try again.', 'error');
    }
}

// Send test email
async function sendTestEmail() {
    const email = document.getElementById('email-address').value;
    const userName = document.getElementById('user-name').value;
    
    if (!email) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    try {
        showNotification('Sending test email...', 'info');
        
        const result = await sendTestQuoteEmail(email, userName);
        
        if (result.success) {
            showNotification('Test email sent successfully! Check your inbox.', 'success');
        } else {
            throw new Error(result.error || 'Failed to send test email');
        }
    } catch (error) {
        console.error('Error sending test email:', error);
        showNotification('Failed to send test email. Please try again.', 'error');
    }
}

// Unsubscribe from emails
async function unsubscribeFromEmails() {
    if (!emailSubscriptionData) return;
    
    const confirmed = confirm('Are you sure you want to unsubscribe from daily email quotes?');
    if (!confirmed) return;
    
    try {
        showNotification('Unsubscribing...', 'info');
        
        const result = await unsubscribeFromEmailQuotes(emailSubscriptionData.email);
        
        if (result.success) {
            emailSubscriptionData = null;
            updateEmailWidgetStatus(false);
            showCurrentSubscription(false);
            
            // Stop email scheduler if available
            if (window.resendConfig && window.resendConfig.stopEmailScheduler) {
                try {
                    window.resendConfig.stopEmailScheduler();
                    console.log('Email scheduler stopped successfully');
                } catch (error) {
                    console.error('Error stopping email scheduler:', error);
                }
            }
            
            closeEmailModal();
            showNotification('Successfully unsubscribed from email quotes.', 'success');
        } else {
            throw new Error(result.error || 'Failed to unsubscribe');
        }
    } catch (error) {
        console.error('Error unsubscribing:', error);
        showNotification('Failed to unsubscribe. Please try again.', 'error');
    }
}

// Initialize email functionality when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize email widget after a short delay to ensure all dependencies are loaded
    setTimeout(initializeEmailWidget, 500);
});
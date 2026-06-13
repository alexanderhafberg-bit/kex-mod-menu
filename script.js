// Category switching functionality
document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        
        // Remove active class from all buttons
        document.querySelectorAll('.category-btn').forEach(b => {
            b.classList.remove('active');
        });
        
        // Remove active class from all content
        document.querySelectorAll('.category-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Add active class to corresponding content
        const categoryContent = document.getElementById(category);
        if (categoryContent) {
            categoryContent.classList.add('active');
        }
    });
});

// Checkbox toggle functionality
document.querySelectorAll('.mod-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const modItem = this.closest('.mod-item');
        const modName = modItem.querySelector('.mod-name').textContent;
        const isEnabled = this.checked;
        
        // Update UI feedback
        if (isEnabled) {
            modItem.style.background = 'rgba(80, 150, 80, 0.5)';
        } else {
            modItem.style.background = 'rgba(50, 50, 100, 0.4)';
        }
        
        // Log to console for demo
        console.log(`${modName}: ${isEnabled ? 'ENABLED' : 'DISABLED'}`);
        
        // Update enabled count
        updateEnabledCount();
    });
});

// Search functionality
const searchInput = document.querySelector('.search-input');
searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    const modItems = document.querySelectorAll('.mod-item');
    let visibleCount = 0;
    
    modItems.forEach(item => {
        const modName = item.querySelector('.mod-name').textContent.toLowerCase();
        const modTooltip = item.querySelector('.mod-tooltip').textContent.toLowerCase();
        
        if (modName.includes(searchTerm) || modTooltip.includes(searchTerm)) {
            item.style.display = 'flex';
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });
    
    console.log(`Search: "${searchTerm}" - Found ${visibleCount} mods`);
});

// Mod item click handler
document.querySelectorAll('.mod-item').forEach(item => {
    item.addEventListener('click', function(e) {
        // Don't trigger if checkbox or input is clicked
        if (e.target.tagName === 'INPUT') return;
        
        const modName = this.querySelector('.mod-name').textContent;
        const checkbox = this.querySelector('.mod-checkbox');
        
        // If item has checkbox, toggle it
        if (checkbox) {
            checkbox.checked = !checkbox.checked;
            checkbox.dispatchEvent(new Event('change'));
        } else {
            // Otherwise, log the action
            console.log(`Clicked: ${modName}`);
        }
    });
});

// Update enabled count
function updateEnabledCount() {
    const enabledCheckboxes = document.querySelectorAll('.mod-checkbox:checked').length;
    document.querySelector('.enabled-count').textContent = enabledCheckboxes;
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // ESC to clear search
    if (e.key === 'Escape') {
        searchInput.value = '';
        document.querySelectorAll('.mod-item').forEach(item => {
            item.style.display = 'flex';
        });
    }
    
    // Ctrl/Cmd + F to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Numbers 1-6 to switch categories
    const categoryNumber = parseInt(e.key);
    if (categoryNumber >= 1 && categoryNumber <= 6) {
        const categories = ['main', 'advantages', 'visuals', 'fun', 'settings', 'admin'];
        const categoryBtn = document.querySelector(`[data-category="${categories[categoryNumber - 1]}"]`);
        if (categoryBtn) {
            categoryBtn.click();
        }
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('KEX Mod Menu - Rainbow Edition loaded!');
    updateEnabledCount();
    
    // Add some visual feedback on page load
    const menuContainer = document.querySelector('.menu-container');
    menuContainer.style.opacity = '0';
    setTimeout(() => {
        menuContainer.style.transition = 'opacity 0.5s ease';
        menuContainer.style.opacity = '1';
    }, 10);
});

// Add context menu to mod items
document.querySelectorAll('.mod-item').forEach(item => {
    item.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        const modName = this.querySelector('.mod-name').textContent;
        
        // Create custom context menu
        const menu = document.createElement('div');
        menu.style.cssText = `
            position: fixed;
            top: ${e.clientY}px;
            left: ${e.clientX}px;
            background: rgba(20, 20, 40, 0.95);
            border: 2px solid #00ffff;
            border-radius: 5px;
            z-index: 1000;
            box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
            min-width: 150px;
        `;
        
        menu.innerHTML = `
            <div style="padding: 8px; color: #00ffff; font-size: 0.85em; cursor: pointer; hover: background rgba(0, 255, 255, 0.2);" onclick="alert('Added to favorites'); this.parentElement.remove();">
                ⭐ Add to Favorites
            </div>
            <div style="padding: 8px; color: #ff00ff; font-size: 0.85em; cursor: pointer; border-top: 1px solid rgba(0, 255, 255, 0.2);" onclick="alert('Info for: ${modName}'); this.parentElement.remove();">
                ℹ️ More Info
            </div>
        `;
        
        document.body.appendChild(menu);
        
        // Remove menu when clicking elsewhere
        const removeMenu = () => {
            menu.remove();
            document.removeEventListener('click', removeMenu);
        };
        
        setTimeout(() => {
            document.addEventListener('click', removeMenu);
        }, 10);
    });
});

// Rainbow animation on hover (bonus feature)
document.addEventListener('mousemove', function(e) {
    const menuContainer = document.querySelector('.menu-container');
    const rect = menuContainer.getBoundingClientRect();
    
    if (e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top && e.clientY <= rect.bottom) {
        
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        menuContainer.style.setProperty('--mouse-x', x + '%');
        menuContainer.style.setProperty('--mouse-y', y + '%');
    }
});

// Console greeting
console.log('%c🌈 KEX MOD MENU - RAINBOW EDITION 🌈', 'color: #ff00ff; font-size: 20px; font-weight: bold; text-shadow: 0 0 10px #00ffff;');
console.log('%cWelcome to the mod menu! Use Ctrl+F to search, or press 1-6 to switch categories.', 'color: #00ffff; font-size: 14px;');
console.log('%cRight-click on mods for additional options.', 'color: #00ff00; font-size: 12px;');

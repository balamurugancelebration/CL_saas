import re

with open('css/style.css', 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

# Remove the messy section at the end
content = content[:content.find('/* ── Mobile Settings Page Optimization')]

new_css = """/* ── Mobile Settings Page Optimization (<1023px) ── */
@media (max-width: 1023px) {
    /* Combine all settings sections into one scrolling page for mobile */
    .settings-nav { 
        display: none !important; 
    }
    
    .settings-pane { 
        display: block !important; 
        opacity: 1 !important; 
        margin-bottom: 2rem; 
        animation: none !important; /* Remove fade-in to prevent flickering */
    }
}
"""

with open('css/style.css', 'w', encoding='utf-8') as f:
    f.write(content + new_css)

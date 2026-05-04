import re

with open('css/style.css', 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

# Find where the media hover none starts to chop off the bad powershell echo
content = content[:content.find('@media (hover: none)')]

new_css = """@media (hover: none) {
    .stat-card:hover        { transform: none; box-shadow: var(--shadow-card); }
    .post-card:hover        { transform: none; box-shadow: var(--shadow-card); }
    .btn-primary:hover      { transform: none; }
}

/* ── Mobile Settings Page Optimization (<1023px) ── */
@media (max-width: 1023px) {
    /* Hide the Appearance Nav Item */
    .settings-nav button[data-pane="settings-appearance"] {
        display: none !important;
    }
    
    /* When Account is active, Appearance should also be active (visible) */
    #settings-account:not([style*="display: none"]) ~ #settings-appearance {
        display: block !important;
    }
}
"""

with open('css/style.css', 'w', encoding='utf-8') as f:
    f.write(content + new_css)

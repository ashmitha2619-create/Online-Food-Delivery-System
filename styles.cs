/* ==========================================================
   Online Food Delivery System - styles.css
   ========================================================== */

:root {
  --ink: #2b2118;
  --bg: #fffaf3;
  --primary: #b82e1a;
  --line: #ead9c4;
  --error: #a4161a;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: system-ui, "Segoe UI", sans-serif;
  line-height: 1.6;
  color: var(--ink);
  background: var(--bg);
}

header {
  padding: 1.5rem;
  color: #ffffff;
  background: var(--primary);
}

h1 { margin: 0; font-size: clamp(1.6rem, 5vw, 2.4rem); }
header p { margin: 0.25rem 0 0; }

main {
  max-width: 60rem;
  margin: 0 auto;
  padding: 1.5rem;
}

h2 { margin-top: 0; }

button {
  padding: 0.7rem 1.4rem;
  font: inherit;
  font-weight: 700;
  color: #ffffff;
  background: var(--primary);
  border: 2px solid var(--ink);
  border-radius: 0.4rem;
  cursor: pointer;
}

button:hover { background: var(--ink); }
button:disabled { opacity: 0.6; cursor: wait; }

:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
}

#message { min-height: 1.5rem; font-weight: 600; }
#message.error { color: var(--error); }

/* Cards: as many columns as fit */
.restaurant-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.restaurant-card {
  padding: 1rem 1.25rem;
  background: #ffffff;
  border: 1px solid var(--line);
  border-left: 6px solid var(--primary);
  border-radius: 0.5rem;
}

.restaurant-card h3 { margin: 0 0 0.25rem; }
.restaurant-card p { margin: 0; }

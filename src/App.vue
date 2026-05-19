<template>
  <div class="app" :data-theme="theme">
    <nav class="navbar" :class="{ scrolled: isScrolled }">
      <div class="nav-inner">

        <div class="nav-brand">
          <img src="/public/rule.png" alt="Royal University of Law and Economics" class="brand-logo" />
          <!-- <span class="brand-name">StudentApp</span> -->
        </div>

        <div class="nav-links">
          <span
            v-for="item in visibleNavItems"
            :key="item.key"
            class="nav-link"
            :class="{ active: activePage === item.key, locked: item.protected && !isLoggedIn }"
            @click="handleNavClick(item)"
          >
            <svg class="nav-link-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" v-html="item.icon"></svg>
            {{ item.label }}
            <svg v-if="item.protected && !isLoggedIn" class="lock-icon" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0110 0v4"/>
            </svg>
          </span>
        </div>

        <!-- ── Dark Mode Toggle ───────────────────── -->
        <button
          class="theme-toggle"
          :class="{ 'is-dark': theme === 'dark' }"
          @click="toggleTheme"
          :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          :title="theme === 'dark' ? 'Light mode' : 'Dark mode'"
        >
          <span class="toggle-track">
            <span class="toggle-thumb">
              <svg v-if="theme === 'light'" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="4"/>
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
              </svg>
              <svg v-else width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </span>
          </span>
        </button>

        <!-- ── Auth Section ───────────────────────── -->
        <div class="auth-section">
          <button v-if="!isLoggedIn" class="login-btn" @click="openLogin">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/>
              <polyline points="10 17 15 12 10 7"/>
              <line x1="15" y1="12" x2="3" y2="12"/>
            </svg>
            Student Login
          </button>

          <div v-else class="user-menu" @click="userMenuOpen = !userMenuOpen" v-click-outside="closeUserMenu">
            <div class="user-avatar">{{ userInitials }}</div>
            <span class="user-name">{{ currentUser.name }}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="6 9 12 15 18 9"/>
            </svg>

            <Transition name="dropdown">
              <div v-if="userMenuOpen" class="user-dropdown" @click.stop>
                <div class="dropdown-header">
                  <span class="dropdown-name">{{ currentUser.name }}</span>
                  <span class="dropdown-email">{{ currentUser.email }}</span>
                </div>
                <div class="dropdown-divider"></div>
                <button class="dropdown-item logout" @click="handleLogout">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
                    <polyline points="16 17 21 12 16 7"/>
                    <line x1="21" y1="12" x2="9" y2="12"/>
                  </svg>
                  Sign out
                </button>
              </div>
            </Transition>
          </div>
        </div>

      </div>
    </nav>

    <main class="main-content">
      <Home v-if="activePage === 'home'" @navigate="handleNavigateRequest" />
      <AddStudent v-else-if="activePage === 'add'" />
      <StudentList v-else-if="activePage === 'list'" @edit-student="goToEdit" />
      <StudentEdit v-else-if="activePage === 'edit'" :studentId="selectedStudentId" @go-back="activePage = 'list'" />
      <About   v-else-if="activePage === 'about'" />
      <Contact v-else-if="activePage === 'contact'" />

      <div v-else class="placeholder-page">
        <div class="placeholder-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0110 0v4"/>
          </svg>
        </div>
        <h2>Authentication required</h2>
        <p>Please sign in with your registered student email and password.</p>
        <button class="go-btn" @click="openLogin">Sign in to continue</button>
      </div>
    </main>

    <!-- ── Login Modal ─────────────────────────── -->
    <Transition name="backdrop-fade">
      <div v-if="loginModal.show" class="modal-backdrop" @click="closeLogin">
        <div class="login-modal" @click.stop>
          <div class="login-header">
            <div class="login-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <h2>Student Login</h2>
            <p>Sign in with your registered email and password.</p>
          </div>

          <form @submit.prevent="handleLogin" class="login-form" autocomplete="off">
            <div class="login-field">
              <label>Email address</label>
              <input
                v-model="loginForm.email"
                type="email"
                placeholder="student@example.com"
                required
                autofocus
              />
            </div>

            <div class="login-field">
              <label>Password</label>
              <div class="password-wrap">
                <input
                  v-model="loginForm.password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="••••••••"
                  required
                />
                <button type="button" class="pwd-toggle" @click="showPassword = !showPassword">
                  <svg v-if="!showPassword" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                </button>
              </div>
            </div>

            <div v-if="loginModal.error" class="login-error">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {{ loginModal.error }}
            </div>

            <button type="submit" class="login-submit" :disabled="loginModal.loading">
              <span v-if="!loginModal.loading">Sign in</span>
              <span v-else class="spinner"></span>
            </button>

            <div class="login-hint">
              Don't have an account? Register first via <strong>Add Student</strong>.
            </div>
          </form>

          <button class="login-close" @click="closeLogin" aria-label="Close">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, provide, reactive } from "vue";
import Home from "./components/Home.vue";
import AddStudent from "./components/AddStudent.vue";
import StudentList from "./components/StudentList.vue";
import StudentEdit from "./components/StudentEdit.vue";
import About from "./components/About.vue";
import Contact from "./components/Contact.vue";
import { STUDENTS_API_URL, AUTH_API_URL } from "./config/api";

const API_BASE_URL = STUDENTS_API_URL;
const AUTH_BASE_URL = AUTH_API_URL;

const activePage = ref("home");
const selectedStudentId = ref(null);
const isScrolled = ref(false);

/* ── Theme state ──────────────────────────── */
const theme = ref("light");

function applyThemeToDocument(value) {
  document.documentElement.setAttribute("data-theme", value);
  document.body.setAttribute("data-theme", value);
}
function toggleTheme() {
  theme.value = theme.value === "light" ? "dark" : "light";
}
watch(theme, (val) => {
  localStorage.setItem("studentapp-theme", val);
  applyThemeToDocument(val);
});

provide("theme", theme);
provide("toggleTheme", toggleTheme);

/* ── Auth state ───────────────────────────── */
const currentUser = ref(null);
const isLoggedIn = computed(() => !!currentUser.value);
const userInitials = computed(() => {
  if (!currentUser.value?.name) return "U";
  return currentUser.value.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
});

const userMenuOpen = ref(false);
const showPassword = ref(false);

const loginModal = reactive({ show: false, error: "", loading: false });
const loginForm = reactive({ email: "", password: "" });

function openLogin() {
  loginModal.show = true;
  loginModal.error = "";
  loginForm.email = "";
  loginForm.password = "";
}
function closeLogin() {
  loginModal.show = false;
}

function getTokenFromResponse(data) {
  return data?.token || data?.accessToken || data?.access_token || data?.jwt || "";
}

function getStoredAuthToken() {
  return localStorage.getItem("token")
    || localStorage.getItem("authToken")
    || localStorage.getItem("accessToken")
    || localStorage.getItem("access_token")
    || "";
}

function saveAuthToken(token) {
  if (!token) return;
  localStorage.setItem("token", token);
  localStorage.setItem("authToken", token);
  localStorage.setItem("accessToken", token);
  localStorage.setItem("access_token", token);
}

function getUserFromResponse(data, fallbackEmail) {
  const source = data?.user || data?.student || data?.data || data || {};
  const firstName = source.firstName || source.first_name || "";
  const lastName = source.lastName || source.last_name || "";

  return {
    id: source._id || source.id || "",
    email: source.email || fallbackEmail,
    name: `${firstName} ${lastName}`.trim() || source.name || source.email || fallbackEmail,
  };
}

/* ── 🔑 Login ── */
async function findStudentByApiPassword(email, password) {
  const response = await fetch(API_BASE_URL);
  if (!response.ok) throw new Error(`Server error: ${response.status}`);

  const data = await response.json();
  const list = Array.isArray(data) ? data : data.students || [];
  const normalizedEmail = email.trim().toLowerCase();

  return list.find((student) => {
    const studentEmail = String(student.email || "").trim().toLowerCase();
    return studentEmail === normalizedEmail && student.password === password;
  }) || null;
}

function completeLogin(user, token = "") {
  currentUser.value = user;
  saveAuthToken(token);
  localStorage.setItem("studentapp-user", JSON.stringify(user));
  loginModal.loading = false;
  closeLogin();
}

async function handleLogin() {
  loginModal.loading = true;
  loginModal.error = "";

  try {
    const inputEmail = loginForm.email.trim();
    const inputPassword = loginForm.password;

    const response = await fetch(`${AUTH_BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        email: inputEmail,
        password: inputPassword,
      }),
    });

    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (response.ok) {
      const token = getTokenFromResponse(data);
      if (!token) {
        loginModal.error = "Login succeeded, but the server did not return an access token.";
        loginModal.loading = false;
        return;
      }

      completeLogin(getUserFromResponse(data, inputEmail), token);
      return;
    }

    const matchedStudent = await findStudentByApiPassword(inputEmail, inputPassword);
    if (matchedStudent) {
      completeLogin(getUserFromResponse(matchedStudent, inputEmail));
      return;
    }

    loginModal.error = data.message || data.error || "Invalid email or password.";
    loginModal.loading = false;
  } catch (e) {
    console.error("Login error:", e);
    loginModal.error = "Network error. Please check your connection and try again.";
    loginModal.loading = false;
  }
}

function handleLogout() {
  currentUser.value = null;
  localStorage.removeItem("studentapp-user");
  localStorage.removeItem("token");
  localStorage.removeItem("authToken");
  localStorage.removeItem("accessToken");
  localStorage.removeItem("access_token");
  userMenuOpen.value = false;
  if (["add", "list", "edit"].includes(activePage.value)) {
    activePage.value = "home";
  }
}

function closeUserMenu() {
  userMenuOpen.value = false;
}

/* Click-outside directive */
const vClickOutside = {
  mounted(el, binding) {
    el._clickOutside = (event) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value(event);
      }
    };
    document.addEventListener("click", el._clickOutside);
  },
  unmounted(el) {
    document.removeEventListener("click", el._clickOutside);
  },
};

/* ── Nav items ────────────────────────────── */
const navItems = [
  { key: "home", label: "Home", protected: false,
    icon: `<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>` },
  { key: "add", label: "Add Student", protected: false,
    icon: `<circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 10-16 0"/><line x1="19" y1="11" x2="19" y2="17"/><line x1="16" y1="14" x2="22" y2="14"/>` },
  { key: "list", label: "Student List", protected: false,
    icon: `<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3" cy="6" r="1"/><circle cx="3" cy="12" r="1"/><circle cx="3" cy="18" r="1"/>` },
  { key: "edit", label: "Edit Student", protected: false,
    icon: `<path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>` },
  { key: "about", label: "About", protected: false,
    icon: `<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>` },
  { key: "contact", label: "Contact", protected: false,
    icon: `<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>` }
];

const visibleNavItems = computed(() =>
  navItems.filter((n) => n.key !== "edit")
);

function handleNavClick(item) {
  if (item.protected && !isLoggedIn.value) {
    openLogin();
    return;
  }
  activePage.value = item.key;
}

function handleNavigateRequest(target) {
  const item = navItems.find((n) => n.key === target);
  if (item?.protected && !isLoggedIn.value) {
    openLogin();
    return;
  }
  activePage.value = target;
}

function goToEdit(id) {
  selectedStudentId.value = id;
  activePage.value = "edit";
}

function onScroll() { isScrolled.value = window.scrollY > 8; }

onMounted(() => {
  // Restore theme
  const savedTheme = localStorage.getItem("studentapp-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    theme.value = savedTheme;
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    theme.value = "dark";
  }
  applyThemeToDocument(theme.value);

  // Restore user session
  const savedUser = localStorage.getItem("studentapp-user");
  if (savedUser && getStoredAuthToken()) {
    try { currentUser.value = JSON.parse(savedUser); } catch { /* ignore */ }
  } else if (savedUser) {
    localStorage.removeItem("studentapp-user");
  }

  window.addEventListener("scroll", onScroll);
});

onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>

<style>
/* ── Theme variables (Light) ─────────────────── */
:root,
:root[data-theme="light"] {
  --bg-app:        #f6f8fa;
  --bg-surface:    #ffffff;
  --bg-surface-2:  #f1f3f5;
  --bg-nav:        rgba(255, 255, 255, 0.92);
  --bg-accent-soft:#eeeeff;

  --text-primary:  #1a1f36;
  --text-secondary:#6b7280;
  --text-muted:    #9ca3af;

  --border:        #e3e8ef;
  --shadow-nav:    0 2px 12px rgba(0, 0, 0, 0.07);
  --shadow-modal:  0 24px 60px rgba(0, 0, 0, 0.18);
  --backdrop:      rgba(15, 17, 21, 0.45);

  --accent:        #635bff;
  --accent-hover:  #4f46e5;
  --accent-shadow: rgba(99,91,255,0.4);

  --error:         #df1b41;
  --error-soft:    #fde8ec;

  --input-bg:      #f9fafb;
}

/* ── Theme variables (Dark) ──────────────────── */
:root[data-theme="dark"] {
  --bg-app:        #0f1115;
  --bg-surface:    #181b22;
  --bg-surface-2:  #232733;
  --bg-nav:        rgba(20, 22, 28, 0.85);
  --bg-accent-soft:#2a2750;

  --text-primary:  #f3f4f6;
  --text-secondary:#a1a7b3;
  --text-muted:    #6b7280;

  --border:        #2a2f3a;
  --shadow-nav:    0 2px 12px rgba(0, 0, 0, 0.5);
  --shadow-modal:  0 24px 60px rgba(0, 0, 0, 0.65);
  --backdrop:      rgba(0, 0, 0, 0.65);

  --accent:        #8b85ff;
  --accent-hover:  #a59fff;
  --accent-shadow: rgba(139,133,255,0.35);

  --error:         #f87171;
  --error-soft:    rgba(248, 113, 113, 0.18);

  --input-bg:      #232733;
}

/* ── Reset / globals ─────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: var(--bg-app);
  color: var(--text-primary);
  transition: background 0.25s ease, color 0.25s ease;
}

.app { min-height: 100vh; display: flex; flex-direction: column; }

/* ── Navbar ──────────────────────────────────── */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--bg-nav);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: box-shadow 0.25s ease, background 0.25s ease, border-color 0.25s ease;
}
.navbar.scrolled { box-shadow: var(--shadow-nav); }

.nav-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 28px;
  height: 56px;
  display: flex;
  align-items: center;
  gap: 24px;
}

.nav-brand { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
.brand-logo {
  height: 36px;
  width: auto;
  object-fit: contain;
  display: block;
}
.brand-name {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.3px;
}

/* Links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: 1;
}
.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 7px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text-secondary);
  cursor: pointer;
  user-select: none;
  transition: color 0.18s, background 0.18s;
  white-space: nowrap;
}
.nav-link:hover { color: var(--text-primary); background: var(--bg-surface-2); }
.nav-link.active {
  color: var(--accent);
  background: var(--bg-accent-soft);
  font-weight: 600;
}
.nav-link.locked { color: var(--text-muted); opacity: 0.75; }
.nav-link.locked:hover { background: transparent; color: var(--text-secondary); }
.nav-link-icon { flex-shrink: 0; transition: transform 0.2s; }
.nav-link:hover .nav-link-icon { transform: scale(1.1); }
.lock-icon { opacity: 0.7; margin-left: 2px; }

/* Theme toggle */
.theme-toggle {
  background: none; border: none; padding: 0; cursor: pointer;
  flex-shrink: 0; display: flex; align-items: center;
}
.toggle-track {
  position: relative;
  width: 42px; height: 22px;
  background: var(--bg-surface-2);
  border: 1px solid var(--border);
  border-radius: 999px;
  display: flex; align-items: center; padding: 2px;
  transition: background 0.25s ease, border-color 0.25s ease;
}
.theme-toggle.is-dark .toggle-track {
  background: var(--bg-accent-soft);
  border-color: var(--accent);
}
.toggle-thumb {
  width: 16px; height: 16px;
  background: var(--bg-surface);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: var(--accent);
  box-shadow: 0 1px 3px rgba(0,0,0,0.15);
  transform: translateX(0);
  transition: transform 0.28s cubic-bezier(0.5, 0, 0.2, 1.4), background 0.25s ease, color 0.25s ease;
}
.theme-toggle.is-dark .toggle-thumb {
  transform: translateX(20px);
  background: var(--accent);
  color: #ffffff;
}

/* ── Auth Section ────────────────────────────── */
.auth-section { flex-shrink: 0; position: relative; }

.login-btn {
  display: flex; align-items: center; gap: 6px;
  padding: 7px 14px;
  background: var(--accent);
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  box-shadow: 0 1px 3px var(--accent-shadow);
}
.login-btn:hover {
  background: var(--accent-hover);
  transform: translateY(-1px);
  box-shadow: 0 4px 10px var(--accent-shadow);
}

.user-menu {
  display: flex; align-items: center; gap: 8px;
  padding: 4px 10px 4px 4px;
  border-radius: 999px;
  background: var(--bg-surface-2);
  border: 1px solid var(--border);
  cursor: pointer;
  transition: background 0.18s, border-color 0.18s;
  color: var(--text-primary);
}
.user-menu:hover { border-color: var(--accent); }

.user-avatar {
  width: 26px; height: 26px;
  border-radius: 50%;
  background: var(--accent);
  color: #ffffff;
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 700;
  letter-spacing: 0.3px;
}
.user-name {
  font-size: 13px; font-weight: 600;
  color: var(--text-primary);
  max-width: 140px;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}

.user-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 6px;
  min-width: 220px;
  box-shadow: var(--shadow-modal);
  z-index: 200;
}
.dropdown-header {
  padding: 12px 12px 10px;
  display: flex; flex-direction: column; gap: 2px;
}
.dropdown-name { font-size: 13px; font-weight: 700; color: var(--text-primary); }
.dropdown-email { font-size: 12px; color: var(--text-secondary); word-break: break-all; }
.dropdown-divider { height: 1px; background: var(--border); margin: 4px 0; }
.dropdown-item {
  width: 100%;
  display: flex; align-items: center; gap: 10px;
  padding: 9px 12px;
  background: none; border: none;
  cursor: pointer;
  font-size: 13px; font-weight: 500;
  color: var(--text-primary);
  border-radius: 8px;
  transition: background 0.15s;
  text-align: left;
}
.dropdown-item:hover { background: var(--bg-surface-2); }
.dropdown-item.logout { color: var(--error); }
.dropdown-item.logout:hover { background: var(--error-soft); }

.dropdown-enter-active, .dropdown-leave-active {
  transition: opacity 0.15s, transform 0.15s;
}
.dropdown-enter-from, .dropdown-leave-to {
  opacity: 0; transform: translateY(-6px);
}

/* ── Main content ────────────────────────────── */
.main-content { flex: 1; }

/* Placeholder pages */
.placeholder-page {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  min-height: calc(100vh - 56px);
  gap: 12px; padding: 40px 16px;
  animation: fade-up 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  text-align: center;
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
.placeholder-icon {
  width: 72px; height: 72px;
  border-radius: 20px;
  background: var(--bg-accent-soft);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 8px;
  color: var(--accent);
}
.placeholder-page h2 {
  font-size: 20px; font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.3px;
}
.placeholder-page p {
  font-size: 14px; color: var(--text-secondary);
  max-width: 360px;
}
.go-btn {
  margin-top: 8px;
  padding: 9px 20px;
  background: var(--accent);
  color: white; border: none;
  border-radius: 8px;
  font-size: 13.5px; font-weight: 600;
  cursor: pointer;
  transition: background 0.18s, transform 0.15s, box-shadow 0.18s;
  box-shadow: 0 1px 3px var(--accent-shadow);
}
.go-btn:hover {
  background: var(--accent-hover);
  transform: translateY(-1px);
  box-shadow: 0 4px 10px var(--accent-shadow);
}

/* ── Login Modal ─────────────────────────────── */
.modal-backdrop {
  position: fixed; inset: 0;
  background: var(--backdrop);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: flex; align-items: center; justify-content: center;
  z-index: 1000;
  padding: 20px;
}
.backdrop-fade-enter-active, .backdrop-fade-leave-active {
  transition: opacity 0.25s ease;
}
.backdrop-fade-enter-from, .backdrop-fade-leave-to { opacity: 0; }

.login-modal {
  position: relative;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 32px 28px;
  width: 100%; max-width: 380px;
  box-shadow: var(--shadow-modal);
  animation: modal-in 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
@keyframes modal-in {
  from { opacity: 0; transform: translateY(20px) scale(0.96); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

.login-close {
  position: absolute; top: 14px; right: 14px;
  width: 28px; height: 28px;
  background: var(--bg-surface-2);
  border: none; border-radius: 8px;
  color: var(--text-secondary);
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background 0.15s, color 0.15s;
}
.login-close:hover { background: var(--bg-accent-soft); color: var(--accent); }

.login-header {
  display: flex; flex-direction: column;
  align-items: center; text-align: center;
  gap: 10px; margin-bottom: 24px;
}
.login-icon {
  width: 52px; height: 52px;
  border-radius: 14px;
  background: var(--bg-accent-soft);
  color: var(--accent);
  display: flex; align-items: center; justify-content: center;
}
.login-header h2 {
  font-size: 19px; font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.4px;
}
.login-header p { font-size: 13px; color: var(--text-secondary); }

.login-form { display: flex; flex-direction: column; gap: 14px; }
.login-field { display: flex; flex-direction: column; gap: 6px; }
.login-field label {
  font-size: 12px; font-weight: 600;
  color: var(--text-primary);
}
.login-field input {
  width: 100%;
  padding: 10px 12px;
  font-size: 13.5px;
  color: var(--text-primary);
  background: var(--input-bg);
  border: 1.5px solid var(--border);
  border-radius: 9px;
  outline: none;
  transition: border-color 0.18s, box-shadow 0.18s, background 0.25s ease;
  font-family: inherit;
}
.login-field input::placeholder { color: var(--text-muted); }
.login-field input:focus {
  border-color: var(--accent);
  background: var(--bg-surface);
  box-shadow: 0 0 0 3px var(--accent-shadow);
}

.password-wrap { position: relative; }
.password-wrap input { padding-right: 36px; }
.pwd-toggle {
  position: absolute; top: 50%; right: 8px;
  transform: translateY(-50%);
  background: none; border: none;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 6px; border-radius: 6px;
  display: flex;
  transition: color 0.15s;
}
.pwd-toggle:hover { color: var(--accent); }

.login-error {
  display: flex; align-items: center; gap: 8px;
  padding: 9px 12px;
  background: var(--error-soft);
  color: var(--error);
  border-radius: 8px;
  font-size: 12.5px; font-weight: 500;
}

.login-submit {
  margin-top: 4px;
  padding: 11px;
  background: var(--accent);
  color: #ffffff;
  border: none;
  border-radius: 9px;
  font-size: 14px; font-weight: 600;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background 0.18s, transform 0.15s, box-shadow 0.18s;
  box-shadow: 0 4px 12px var(--accent-shadow);
}
.login-submit:hover:not(:disabled) {
  background: var(--accent-hover);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px var(--accent-shadow);
}
.login-submit:disabled { opacity: 0.7; cursor: not-allowed; }

.spinner {
  width: 16px; height: 16px;
  border: 2px solid rgba(255,255,255,0.4);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.login-hint {
  margin-top: 6px;
  padding: 9px 12px;
  background: var(--bg-surface-2);
  border-radius: 8px;
  font-size: 11.5px;
  color: var(--text-secondary);
  text-align: center;
}
.login-hint strong { color: var(--text-primary); font-weight: 700; }

/* ── Responsive ──────────────────────────────── */
@media (max-width: 720px) {
  .nav-inner { padding: 0 16px; gap: 12px; }
  .nav-link  { padding: 6px 8px; font-size: 12.5px; gap: 4px; }
  .brand-name { display: none; }
  .brand-logo { height: 30px; }
  .toggle-track { width: 38px; height: 20px; }
  .toggle-thumb { width: 14px; height: 14px; }
  .theme-toggle.is-dark .toggle-thumb { transform: translateX(18px); }
  .user-name { display: none; }
  .login-btn { padding: 7px 10px; }
}
</style>

<template>
  <div class="stripe-page">
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>

    <div class="home-container" :class="{ mounted: isMounted }">
      <!-- Hero Section -->
      <section class="hero anim-item" style="--i: 0">
        <div class="hero-content">
          <div class="brand-logo">
            <img src="/public/rule-logo.png" alt="RULE logo" />
          </div>
          <h1>
            <span class="welcome-prefix">Welcome to</span>
            <span class="text-gradient">StudentApp</span>
          </h1>
          <p class="subtitle">
            A streamlined platform for managing student records, tracking progress, and maintaining
            educational excellence.
          </p>
          <div class="hero-actions">
            <button class="primary-btn" @click="$emit('navigate', 'add')">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Register Student
            </button>
            <button class="secondary-btn" @click="$emit('navigate', 'list')">View Directory</button>
          </div>
        </div>
        <div class="hero-visual">
          <div class="visual-container">
            <div class="main-card floating" style="--d: 0s">
              <div class="card-header-v">
                <!-- Vue.js Logo replacing gray avatar -->
                <div class="v-avatar">
                  <svg
                    viewBox="0 0 261.76 226.69"
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                  >
                    <path
                      d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.876 226.688L261.749.001z"
                      fill="#41b883"
                    />
                    <path
                      d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.325 135.654L209.398.001z"
                      fill="#34495e"
                    />
                  </svg>
                </div>
                <div class="v-info">
                  <div class="v-line" style="width: 80px"></div>
                  <div class="v-line" style="width: 50px; opacity: 0.5"></div>
                </div>
                <div class="v-status"></div>
              </div>
              <div class="v-content">
                <div class="v-bar-chart">
                  <div class="v-bar" style="height: 40%; --i: 1"></div>
                  <div class="v-bar" style="height: 75%; --i: 2"></div>
                  <div class="v-bar" style="height: 50%; --i: 3"></div>
                  <div class="v-bar" style="height: 90%; --i: 4"></div>
                  <div class="v-bar" style="height: 65%; --i: 5"></div>
                </div>
              </div>
            </div>

            <div class="floating-badge badge-1 floating-alt" style="--d: -1s">
              <div class="b-icon">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span>Data Synced</span>
            </div>

            <div class="floating-badge badge-2 floating" style="--d: -2s">
              <div class="b-circle"></div>
              <span>99% Uptime</span>
            </div>

            <div class="glass-deco"></div>
          </div>
        </div>
      </section>

      <!-- Stats Grid -->
      <div class="stats-grid">
        <div class="stat-card anim-item" style="--i: 1">
          <div class="stat-icon purple">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-label">Total Enrollment</span>
            <span class="stat-value">{{ stats.total }}</span>
          </div>
        </div>

        <div class="stat-card anim-item" style="--i: 2">
          <div class="stat-icon green">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-label">Active Students</span>
            <span class="stat-value">{{ stats.active }}</span>
          </div>
        </div>

        <div class="stat-card anim-item" style="--i: 3">
          <div class="stat-icon blue">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <polygon
                points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
              />
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-label">Avg. Academic Score</span>
            <span class="stat-value">{{ stats.avgScore }}</span>
          </div>
        </div>
      </div>

      <!-- Features Section -->
      <div class="features-section anim-item" style="--i: 4">
        <h3>Quick Access</h3>
        <div class="features-grid">
          <div class="feature-item" @click="$emit('navigate', 'list')">
            <div class="feature-icon">🔍</div>
            <h4>Search Directory</h4>
            <p>Find student profiles by name or ID.</p>
          </div>
          <div class="feature-item" @click="$emit('navigate', 'add')">
            <div class="feature-icon">📝</div>
            <h4>Registration</h4>
            <p>Add new student records to system.</p>
          </div>
          <div class="feature-item" @click="$emit('navigate', 'about')">
            <div class="feature-icon">✨</div>
            <h4>About System</h4>
            <p>Learn more about our mission and tech stack.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue'
import { STUDENTS_API_URL } from '../config/api'

defineEmits(['navigate'])

const isMounted = ref(false)
const stats = reactive({
  total: '...',
  active: '...',
  avgScore: '...',
})

onMounted(async () => {
  setTimeout(() => (isMounted.value = true), 30)
  fetchStats()
})

async function fetchStats() {
  try {
    const response = await fetch(STUDENTS_API_URL)
    const data = await response.json()
    const list = Array.isArray(data) ? data : data.students || []

    stats.total = list.length
    stats.active = list.filter((s) => s.active || s.status === 'active').length

    if (list.length > 0) {
      const sum = list.reduce((acc, s) => acc + (Number(s.score) || 0), 0)
      stats.avgScore = (sum / list.length).toFixed(1)
    } else {
      stats.avgScore = '0'
    }
  } catch (e) {
    stats.total = 0
    stats.active = 0
    stats.avgScore = 0
  }
}
</script>

<style scoped>
/* ─── Design Tokens (Light) ─────────────────────────────── */
.stripe-page {
  --purple: #635bff;
  --purple-hover: #4f46e5;
  --success: #0da37f;
  --success-light: rgba(13, 163, 127, 0.12);
  --blue: #0ea5e9;

  --text-1: #0f172a;
  --text-2: #64748b;
  --border: #e2e8f0;
  --bg: #f6f9fc;
  --card-bg: #ffffff;
  --card-soft: rgba(99, 91, 255, 0.04);
  --muted-bg: #f1f5f9;
  --chart-bg: rgba(99, 91, 255, 0.1);

  --shadow-soft: rgba(15, 23, 42, 0.06);
  --shadow-card: rgba(15, 23, 42, 0.1);

  --orb-1-color: rgba(99, 91, 255, 0.1);
  --orb-2-color: rgba(13, 163, 127, 0.08);
  --gradient-from: #635bff;
  --gradient-to: #9333ea;
  --bar-fill-from: rgba(99, 91, 255, 0.7);

  --font: 'DM Sans', sans-serif;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);

  position: relative;
  min-height: 100vh;
  padding: 48px 16px;
  font-family: var(--font);
  background: var(--bg);
  color: var(--text-1);
  overflow: hidden;
  transition:
    background 0.3s ease,
    color 0.3s ease;
}

/* ─── Design Tokens (Dark) ──────────────────────────────── */
[data-theme='dark'] .stripe-page {
  --purple: #8b85ff;
  --purple-hover: #a59fff;
  --success: #10b981;
  --success-light: rgba(16, 185, 129, 0.18);
  --blue: #38bdf8;

  --text-1: #f3f4f6;
  --text-2: #9ca3af;
  --border: #2a2f3a;
  --bg: #0f1115;
  --card-bg: #181b22;
  --card-soft: rgba(139, 133, 255, 0.08);
  --muted-bg: #232733;
  --chart-bg: rgba(139, 133, 255, 0.18);

  --shadow-soft: rgba(0, 0, 0, 0.35);
  --shadow-card: rgba(0, 0, 0, 0.55);

  --orb-1-color: rgba(139, 133, 255, 0.18);
  --orb-2-color: rgba(13, 163, 127, 0.14);
  --gradient-from: #a59fff;
  --gradient-to: #c084fc;
  --bar-fill-from: rgba(139, 133, 255, 0.55);
}

/* ─── Background Orbs ───────────────────────────────────── */
.orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}
.orb-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, var(--orb-1-color), transparent 70%);
  top: -120px;
  left: -100px;
}
.orb-2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, var(--orb-2-color), transparent 70%);
  bottom: -50px;
  right: -100px;
}

/* ─── Layout ────────────────────────────────────────────── */
.home-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
}

/* ─── Animations ────────────────────────────────────────── */
.anim-item {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.6s var(--ease-out),
    transform 0.6s var(--ease-out);
  transition-delay: calc(var(--i) * 110ms);
}
.mounted .anim-item {
  opacity: 1;
  transform: translateY(0);
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}
@keyframes float-alt {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(10px, -10px);
  }
}
.floating {
  animation: float 6s ease-in-out infinite;
  animation-delay: var(--d);
}
.floating-alt {
  animation: float-alt 7s ease-in-out infinite;
  animation-delay: var(--d);
}

/* ─── Hero ──────────────────────────────────────────────── */
.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding: 40px 0 80px;
}
.hero-content {
  flex: 1;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}
.brand-logo img {
  width: 320px;
  max-width: 100%;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 8px 22px rgba(15, 23, 42, 0.18));
  transition: transform 0.3s var(--ease-out);
}
.brand-logo img:hover {
  transform: scale(1.06) rotate(-2deg);
}
[data-theme='dark'] .brand-logo img {
  filter: drop-shadow(0 4px 14px rgba(0, 0, 0, 0.5));
}

.hero h1 {
  font-size: 48px;
  font-weight: 800;
  color: var(--text-1);
  letter-spacing: -1.5px;
  margin: 0 0 20px;
  line-height: 1.1;
}
.welcome-prefix {
  display: block;
  font-size: 20px;
  font-weight: 600;
  color: var(--text-2);
  margin-bottom: 8px;
  letter-spacing: 0;
}
.text-gradient {
  background: linear-gradient(135deg, var(--gradient-from), var(--gradient-to));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.subtitle {
  font-size: 18px;
  color: var(--text-2);
  line-height: 1.6;
  margin-bottom: 32px;
  max-width: 500px;
}

/* Buttons */
.hero-actions {
  display: flex;
  gap: 16px;
}

.primary-btn {
  background: var(--purple);
  color: #fff;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition:
    background 0.2s,
    transform 0.2s,
    box-shadow 0.2s;
  box-shadow: 0 4px 14px rgba(99, 91, 255, 0.3);
}
.primary-btn:hover {
  background: var(--purple-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(99, 91, 255, 0.38);
}
[data-theme='dark'] .primary-btn {
  box-shadow: 0 4px 14px rgba(139, 133, 255, 0.3);
}
[data-theme='dark'] .primary-btn:hover {
  box-shadow: 0 6px 20px rgba(139, 133, 255, 0.42);
}

.secondary-btn {
  background: var(--card-bg);
  color: var(--text-1);
  border: 1px solid var(--border);
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.2s,
    border-color 0.2s,
    transform 0.2s;
}
.secondary-btn:hover {
  background: var(--card-soft);
  border-color: var(--purple);
  transform: translateY(-2px);
}

/* ─── Hero Visual ───────────────────────────────────────── */
.hero-visual {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}
.visual-container {
  position: relative;
  width: 340px;
  height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.main-card {
  width: 280px;
  height: 170px;
  background: var(--card-bg);
  border-radius: 20px;
  box-shadow: 0 20px 50px var(--shadow-card);
  padding: 24px;
  position: relative;
  z-index: 2;
  border: 1px solid var(--border);
  transition:
    background 0.3s ease,
    border-color 0.3s ease;
}
.card-header-v {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

/* Vue logo avatar */
.v-avatar {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #e8fdf5 0%, #d4f7ee 100%);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(65, 184, 131, 0.2);
}
[data-theme='dark'] .v-avatar {
  background: linear-gradient(135deg, rgba(65, 184, 131, 0.18) 0%, rgba(65, 184, 131, 0.08) 100%);
  border-color: rgba(65, 184, 131, 0.25);
}

.v-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.v-line {
  height: 6px;
  background: var(--muted-bg);
  border-radius: 3px;
}
.v-status {
  margin-left: auto;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 0 4px var(--success-light);
  flex-shrink: 0;
}

/* Bar chart */
.v-bar-chart {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  height: 60px;
  padding: 0 10px;
}
.v-bar {
  flex: 1;
  background: var(--chart-bg);
  border-radius: 4px 4px 2px 2px;
  position: relative;
  overflow: hidden;
}
.v-bar::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 0;
  background: linear-gradient(180deg, var(--bar-fill-from), var(--purple));
  border-radius: inherit;
  transition: height 1s var(--ease-out);
  transition-delay: calc(var(--i) * 0.1s + 0.5s);
}
.mounted .v-bar::after {
  height: 100%;
}

/* Floating badges */
.floating-badge {
  position: absolute;
  z-index: 3;
  background: var(--card-bg);
  padding: 10px 16px;
  border-radius: 12px;
  box-shadow: 0 10px 25px var(--shadow-card);
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 700;
  color: var(--text-1);
  border: 1px solid var(--border);
  white-space: nowrap;
  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    color 0.3s ease;
}
.badge-1 {
  top: -10px;
  right: 0px;
}
.badge-2 {
  bottom: 10px;
  left: -20px;
}

.b-icon {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--success-light);
  color: var(--success);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.b-circle {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--blue);
  flex-shrink: 0;
}

.glass-deco {
  position: absolute;
  width: 200px;
  height: 200px;
  background: linear-gradient(135deg, var(--gradient-from), var(--gradient-to));
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.12;
  z-index: 1;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
[data-theme='dark'] .glass-deco {
  opacity: 0.18;
}

/* ─── Stats ─────────────────────────────────────────────── */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 60px;
}
.stat-card {
  background: var(--card-bg);
  padding: 24px;
  border-radius: 16px;
  border: 1px solid var(--border);
  box-shadow: 0 2px 8px var(--shadow-soft);
  display: flex;
  align-items: center;
  gap: 20px;
  transition:
    transform 0.25s var(--ease-out),
    box-shadow 0.25s,
    background 0.3s ease,
    border-color 0.3s ease;
}
.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px var(--shadow-card);
}
.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.stat-icon.purple {
  background: var(--chart-bg);
  color: var(--purple);
}
.stat-icon.green {
  background: var(--success-light);
  color: var(--success);
}
.stat-icon.blue {
  background: rgba(14, 165, 233, 0.12);
  color: var(--blue);
}
[data-theme='dark'] .stat-icon.blue {
  background: rgba(56, 189, 248, 0.18);
}

.stat-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.stat-label {
  font-size: 13px;
  color: var(--text-2);
  font-weight: 500;
}
.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-1);
  line-height: 1;
}

/* ─── Features ──────────────────────────────────────────── */
.features-section h3 {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--text-2);
  font-weight: 600;
  margin: 0 0 20px;
}
.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.feature-item {
  background: var(--card-bg);
  padding: 32px;
  border-radius: 16px;
  border: 1px solid var(--border);
  cursor: pointer;
  transition:
    border-color 0.2s,
    background 0.3s ease,
    transform 0.2s,
    box-shadow 0.2s;
}
.feature-item:hover {
  border-color: var(--purple);
  background: var(--card-soft);
  transform: translateY(-3px);
  box-shadow: 0 8px 24px var(--shadow-soft);
}
.feature-icon {
  font-size: 32px;
  margin-bottom: 16px;
}
.feature-item h4 {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-1);
}
.feature-item p {
  margin: 0;
  font-size: 14px;
  color: var(--text-2);
  line-height: 1.5;
}

/* ─── Responsive ────────────────────────────────────────── */
@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    text-align: center;
    padding-bottom: 48px;
  }
  .brand-logo {
    justify-content: center;
  }
  .hero h1 {
    font-size: 36px;
  }
  .hero-actions {
    justify-content: center;
    flex-wrap: wrap;
  }
  .hero-visual {
    display: none;
  }
  .stats-grid {
    grid-template-columns: 1fr;
  }
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>

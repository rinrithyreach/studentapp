<template>
  <div class="about-page">

    <!-- Hero -->
    <section class="hero">
      <div class="hero-badge">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
        </svg>
        Student Management System
      </div>
      <h1 class="hero-title">Simple student<br><span class="accent">management</span></h1>
      <p class="hero-sub">Rin Rithyreach IT3C02 build StudentApp lightweight tool for managing student records — built with Vue js</p>
    </section>

    <section class="token-panel">
      <div class="token-header">
        <span class="token-label">Saved API Token</span>
        <span class="token-status" :class="{ active: Boolean(savedToken) }">
          {{ savedToken ? 'Available' : 'Missing' }}
        </span>
      </div>

      <div class="token-input-row">
        <input
          v-model="tokenInput"
          type="text"
          class="token-input"
          placeholder="Paste your API token here…"
          @paste="onPaste"
          @keydown.enter="saveToken"
        />
        <button class="token-btn paste" type="button" @click="pasteFromClipboard">Paste</button>
        <button class="token-btn save" type="button" :disabled="!tokenInput.trim()" @click="saveToken">Save</button>
        <button class="token-btn clear" type="button" :disabled="!savedToken && !tokenInput" @click="clearToken">Clear</button>
      </div>

      <p v-if="feedback" class="token-feedback" :class="feedbackType">{{ feedback }}</p>

      <code class="token-value">{{ savedToken || 'No token saved yet. Paste one above to save it.' }}</code>
    </section>

  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const savedToken = ref('')
const tokenInput = ref('')
const feedback = ref('')
const feedbackType = ref('success')
let feedbackTimer = null

function getSavedToken() {
  return localStorage.getItem('token')
    || localStorage.getItem('authToken')
    || localStorage.getItem('accessToken')
    || localStorage.getItem('access_token')
    || ''
}

function refreshToken() {
  savedToken.value = getSavedToken()
}

function flash(message, type = 'success') {
  feedback.value = message
  feedbackType.value = type
  clearTimeout(feedbackTimer)
  feedbackTimer = setTimeout(() => (feedback.value = ''), 2400)
}

function onPaste(event) {
  const text = (event.clipboardData || window.clipboardData)?.getData('text') ?? ''
  if (text) {
    event.preventDefault()
    tokenInput.value = text.trim()
  }
}

async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText()
    if (text) {
      tokenInput.value = text.trim()
      flash('Pasted from clipboard.')
    } else {
      flash('Clipboard is empty.', 'error')
    }
  } catch {
    flash('Cannot read clipboard. Use Ctrl+V instead.', 'error')
  }
}

function saveToken() {
  const value = tokenInput.value.trim()
  if (!value) return
  localStorage.setItem('token', value)
  savedToken.value = value
  tokenInput.value = ''
  flash('Token saved.')
}

function clearToken() {
  localStorage.removeItem('token')
  localStorage.removeItem('authToken')
  localStorage.removeItem('accessToken')
  localStorage.removeItem('access_token')
  savedToken.value = ''
  tokenInput.value = ''
  flash('Token cleared.')
}

onMounted(() => {
  refreshToken()
  window.addEventListener('focus', refreshToken)
  window.addEventListener('storage', refreshToken)
})

onUnmounted(() => {
  window.removeEventListener('focus', refreshToken)
  window.removeEventListener('storage', refreshToken)
})
</script>

<style scoped>
/* ─── Design Tokens (Light) ─────────────────────────────── */
.about-page {
  --purple:        #635bff;
  --purple-soft:   #eeeeff;

  --text-1:        #1a1f36;
  --text-2:        #6b7280;
  --text-3:        #9ca3af;
  --text-4:        #d1d5db;

  --border:        #e3e8ef;
  --card-bg:       #ffffff;
  --shadow-sm:     0 1px 3px rgba(0, 0, 0, 0.04);
  --shadow-md:     0 8px 24px rgba(0, 0, 0, 0.07);
  --shadow-stat:   0 6px 18px rgba(99, 91, 255, 0.10);

  /* Feature card colors */
  --feat-bg-purple: #eeeeff;
  --feat-fg-purple: #635bff;
  --feat-bg-green:  #e8f5e9;
  --feat-fg-green:  #22c55e;
  --feat-bg-orange: #fff7ed;
  --feat-fg-orange: #f97316;
  --feat-bg-pink:   #fdf2f8;
  --feat-fg-pink:   #d946ef;

  max-width: 860px;
  margin: 0 auto;
  padding: 48px 28px 80px;
  display: flex;
  flex-direction: column;
  gap: 72px;
  transition: color 0.3s ease;
}

/* ─── Design Tokens (Dark) ──────────────────────────────── */
[data-theme="dark"] .about-page {
  --purple:        #8b85ff;
  --purple-soft:   rgba(139, 133, 255, 0.15);

  --text-1:        #f3f4f6;
  --text-2:        #9ca3af;
  --text-3:        #6b7280;
  --text-4:        #4b5563;

  --border:        #2a2f3a;
  --card-bg:       #181b22;
  --shadow-sm:     0 1px 3px rgba(0, 0, 0, 0.35);
  --shadow-md:     0 8px 24px rgba(0, 0, 0, 0.55);
  --shadow-stat:   0 6px 18px rgba(139, 133, 255, 0.18);

  --feat-bg-purple: rgba(139, 133, 255, 0.15);
  --feat-fg-purple: #a59fff;
  --feat-bg-green:  rgba(34, 197, 94, 0.15);
  --feat-fg-green:  #4ade80;
  --feat-bg-orange: rgba(249, 115, 22, 0.15);
  --feat-fg-orange: #fb923c;
  --feat-bg-pink:   rgba(217, 70, 239, 0.15);
  --feat-fg-pink:   #e879f9;
}

/* ── Hero ─────────────────────────────────────── */
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 20px;
  animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 14px;
  background: var(--purple-soft);
  color: var(--purple);
  border-radius: 99px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.3px;
}

.hero-title {
  font-size: clamp(28px, 5vw, 44px);
  font-weight: 800;
  color: var(--text-1);
  letter-spacing: -1px;
  line-height: 1.15;
}

.hero-title .accent { color: var(--purple); }

.hero-sub {
  font-size: 15px;
  color: var(--text-2);
  max-width: 520px;
  line-height: 1.7;
}

.token-panel {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.token-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.token-label {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-1);
}

.token-status {
  padding: 4px 10px;
  border-radius: 99px;
  background: var(--text-4);
  color: var(--card-bg);
  font-size: 11px;
  font-weight: 700;
}

.token-status.active {
  background: var(--purple);
  color: #ffffff;
}

.token-value {
  display: block;
  padding: 12px;
  border-radius: 8px;
  background: var(--purple-soft);
  color: var(--purple);
  font-size: 12px;
  line-height: 1.5;
  word-break: break-all;
  white-space: pre-wrap;
}

.token-input-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.token-input {
  flex: 1 1 220px;
  min-width: 0;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card-bg);
  color: var(--text-1);
  font-size: 13px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s, background 0.3s ease;
}
.token-input::placeholder { color: var(--text-3); font-family: inherit; }
.token-input:focus {
  border-color: var(--purple);
  box-shadow: 0 0 0 3px var(--purple-soft);
}

.token-btn {
  padding: 0 14px;
  height: 38px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card-bg);
  color: var(--text-1);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s, color 0.15s, opacity 0.15s, transform 0.15s;
}
.token-btn:hover:not(:disabled) {
  border-color: var(--purple);
  color: var(--purple);
  transform: translateY(-1px);
}
.token-btn:disabled { opacity: 0.45; cursor: not-allowed; }

.token-btn.save {
  background: var(--purple);
  border-color: var(--purple);
  color: #fff;
}
.token-btn.save:hover:not(:disabled) {
  background: #4f46e5;
  border-color: #4f46e5;
  color: #fff;
}
.token-btn.clear:hover:not(:disabled) {
  border-color: #df1b41;
  color: #df1b41;
}

.token-feedback {
  font-size: 12px;
  font-weight: 600;
  margin: 0;
}
.token-feedback.success { color: #0da37f; }
.token-feedback.error   { color: #df1b41; }

.hero-stats {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 8px;
}

.stat {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 18px 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 110px;
  animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both;
  animation-delay: var(--delay);
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s, box-shadow 0.2s, background 0.3s ease, border-color 0.3s ease;
}
.stat:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-stat);
}

.stat-value {
  font-size: 24px;
  font-weight: 800;
  color: var(--purple);
  letter-spacing: -0.5px;
}

.stat-label {
  font-size: 11.5px;
  color: var(--text-3);
  font-weight: 500;
}

/* ── Section header ───────────────────────────── */
.section-header {
  text-align: center;
  margin-bottom: 32px;
}

.section-header h2 {
  font-size: 24px;
  font-weight: 800;
  color: var(--text-1);
  letter-spacing: -0.5px;
}

.section-header p {
  font-size: 14px;
  color: var(--text-3);
  margin-top: 6px;
}

/* ── Features ─────────────────────────────────── */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.feature-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: var(--shadow-sm);
  animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both;
  animation-delay: var(--delay);
  transition: transform 0.2s, box-shadow 0.2s, background 0.3s ease, border-color 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.feature-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.feature-card h3 {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-1);
}

.feature-card p {
  font-size: 13px;
  color: var(--text-2);
  line-height: 1.6;
}

/* ── Team ─────────────────────────────────────── */
.team-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
}

.team-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 24px 28px;
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 220px;
  box-shadow: var(--shadow-sm);
  animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both;
  animation-delay: var(--delay);
  transition: transform 0.2s, box-shadow 0.2s, background 0.3s ease, border-color 0.3s ease;
}

.team-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.team-avatar {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 800;
  color: white;
  flex-shrink: 0;
}

.team-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.team-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-1);
}

.team-role {
  font-size: 12px;
  color: var(--text-3);
}

/* ── Mission ──────────────────────────────────── */
.mission {
  animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both;
}

.mission-inner {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 48px 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
  box-shadow: var(--shadow-sm);
  transition: background 0.3s ease, border-color 0.3s ease;
}

.mission-icon {
  width: 60px;
  height: 60px;
  background: var(--purple-soft);
  color: var(--purple);
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.mission-inner h2 {
  font-size: 22px;
  font-weight: 800;
  color: var(--text-1);
  letter-spacing: -0.4px;
}

.mission-inner p {
  font-size: 14.5px;
  color: var(--text-2);
  max-width: 480px;
  line-height: 1.75;
}

.mission-line {
  width: 40px;
  height: 2px;
  background: var(--border);
  border-radius: 2px;
}

.mission-version {
  font-size: 12px;
  color: var(--text-4);
  font-weight: 500;
}

/* ── Animation ────────────────────────────────── */
@keyframes fade-up {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@media (max-width: 600px) {
  .about-page { padding: 32px 16px 60px; gap: 48px; }
  .hero-stats { gap: 8px; }
  .stat { padding: 14px 20px; min-width: 90px; }
  .mission-inner { padding: 32px 20px; }
}
</style>

<template>
  <div class="contact-page">

    <!-- Header -->
    <section class="contact-hero">
      <div class="hero-badge">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
        </svg>
        Get in touch
      </div>
      <h1>We'd love to <span class="accent">hear from you</span></h1>
      <p>Have a question, feedback, or just want to say hello? Fill in the form and we'll get back to you within 24 hours.</p>
    </section>

    <!-- Content grid -->
    <div class="contact-grid">

      <!-- Form card -->
      <div class="form-card">
        <h2 class="card-title">Send a message</h2>

        <div class="form-row">
          <div class="field" :class="{ focused: focus.name, filled: form.name }">
            <label>Full name</label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Your full name"
              @focus="focus.name = true"
              @blur="focus.name = false"
            />
          </div>
          <div class="field" :class="{ focused: focus.email, filled: form.email }">
            <label>Email address</label>
            <input
              v-model="form.email"
              type="email"
              placeholder="you@example.com"
              @focus="focus.email = true"
              @blur="focus.email = false"
            />
          </div>
        </div>

        <div class="field" :class="{ focused: focus.subject, filled: form.subject }">
          <label>Subject</label>
          <input
            v-model="form.subject"
            type="text"
            placeholder="What's this about?"
            @focus="focus.subject = true"
            @blur="focus.subject = false"
          />
        </div>

        <div class="field" :class="{ focused: focus.message, filled: form.message }">
          <label>Message</label>
          <textarea
            v-model="form.message"
            rows="5"
            placeholder="Tell us more..."
            @focus="focus.message = true"
            @blur="focus.message = false"
          ></textarea>
        </div>

        <button class="send-btn" :class="{ loading: sending, sent: sent }" @click="handleSend" :disabled="sending || sent">
          <span v-if="sent" class="btn-content">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Message sent!
          </span>
          <span v-else-if="sending" class="btn-content">
            <span class="spinner"></span>
            Sending…
          </span>
          <span v-else class="btn-content">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
            Send message
          </span>
        </button>
      </div>

      <!-- Info cards -->
      <div class="info-col">
        <div class="info-card" v-for="info in infos" :key="info.label" :style="{ '--delay': info.delay }">
          <div class="info-icon" :style="{ background: info.bg }">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" :stroke="info.color" stroke-width="2" v-html="info.icon"></svg>
          </div>
          <div>
            <span class="info-label">{{ info.label }}</span>
            <span class="info-value">{{ info.value }}</span>
          </div>
        </div>

        <!-- Social -->
        <div class="social-card">
          <span class="social-title">Follow us</span>
          <div class="social-links">
            <a class="social-btn" v-for="s in socials" :key="s.label" href="#" :title="s.label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" v-html="s.icon"></svg>
            </a>
          </div>
        </div>
      </div>

    </div>

    <!-- Map placeholder -->
    <div class="map-card">
      <div class="map-inner">
        <div class="map-pin">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
        <div class="map-text">
          <strong>Phnom Penh, Cambodia</strong>
          <span>Our main office location</span>
        </div>
      </div>
      <!-- Grid decoration -->
      <svg class="map-grid" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" stroke-width="0.8"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const form    = reactive({ name: '', email: '', subject: '', message: '' })
const focus   = reactive({ name: false, email: false, subject: false, message: false })
const sending = ref(false)
const sent    = ref(false)

function handleSend() {
  if (!form.name || !form.email || !form.message) return
  sending.value = true
  setTimeout(() => {
    sending.value = false
    sent.value    = true
    setTimeout(() => { sent.value = false; Object.keys(form).forEach(k => form[k] = '') }, 3500)
  }, 1600)
}

const infos = [
  {
    label: 'Email us',
    value: 'anonymous@gmail.com',
    icon:  `<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>`,
    bg: 'var(--info-bg-purple)', color: 'var(--info-fg-purple)', delay: '0ms'
  },
  {
    label: 'Location',
    value: 'Phnom Penh, Cambodia',
    icon:  `<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>`,
    bg: 'var(--info-bg-green)', color: 'var(--info-fg-green)', delay: '80ms'
  },
  {
    label: 'Response time',
    value: 'Within 24 hours',
    icon:  `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
    bg: 'var(--info-bg-orange)', color: 'var(--info-fg-orange)', delay: '160ms'
  },
]

const socials = [
  { label: 'GitHub',   icon: `<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>` },
  { label: 'Twitter',  icon: `<path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>` },
  { label: 'LinkedIn', icon: `<path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>` },
]
</script>

<style scoped>
/* ─── Design Tokens (Light) ─────────────────────────────── */
.contact-page {
  --purple:        #635bff;
  --purple-hover:  #4f46e5;
  --purple-soft:   #eeeeff;

  --success:       #22c55e;

  --text-1:        #1a1f36;
  --text-2:        #6b7280;
  --text-3:        #9ca3af;
  --text-strong:   #374151;

  --border:        #e3e8ef;
  --card-bg:       #ffffff;
  --input-bg:      #f9fafb;
  --input-bg-focus:#ffffff;
  --placeholder:   #c4c9d4;

  --shadow-sm:     0 1px 3px rgba(0, 0, 0, 0.04);
  --shadow-card:   0 1px 4px rgba(0, 0, 0, 0.05);
  --shadow-md:     0 6px 16px rgba(0, 0, 0, 0.06);

  --focus-ring:    rgba(99, 91, 255, 0.10);

  --grid-stroke:   #e3e8ef;

  /* Info card colors */
  --info-bg-purple: #eeeeff;
  --info-fg-purple: #635bff;
  --info-bg-green:  #e8f5e9;
  --info-fg-green:  #22c55e;
  --info-bg-orange: #fff7ed;
  --info-fg-orange: #f97316;

  --social-bg:     #f6f8fa;
  --social-bg-hover: #eeeeff;

  max-width: 900px;
  margin: 0 auto;
  padding: 48px 28px 80px;
  display: flex;
  flex-direction: column;
  gap: 36px;
  transition: color 0.3s ease;
}

/* ─── Design Tokens (Dark) ──────────────────────────────── */
[data-theme="dark"] .contact-page {
  --purple:        #8b85ff;
  --purple-hover:  #a59fff;
  --purple-soft:   rgba(139, 133, 255, 0.15);

  --success:       #34d399;

  --text-1:        #f3f4f6;
  --text-2:        #9ca3af;
  --text-3:        #6b7280;
  --text-strong:   #d1d5db;

  --border:        #2a2f3a;
  --card-bg:       #181b22;
  --input-bg:      #232733;
  --input-bg-focus:#1f232c;
  --placeholder:   #4b5563;

  --shadow-sm:     0 1px 3px rgba(0, 0, 0, 0.35);
  --shadow-card:   0 1px 4px rgba(0, 0, 0, 0.45);
  --shadow-md:     0 6px 16px rgba(0, 0, 0, 0.55);

  --focus-ring:    rgba(139, 133, 255, 0.20);

  --grid-stroke:   #2a2f3a;

  --info-bg-purple: rgba(139, 133, 255, 0.15);
  --info-fg-purple: #a59fff;
  --info-bg-green:  rgba(34, 197, 94, 0.15);
  --info-fg-green:  #4ade80;
  --info-bg-orange: rgba(249, 115, 22, 0.15);
  --info-fg-orange: #fb923c;

  --social-bg:        #232733;
  --social-bg-hover:  rgba(139, 133, 255, 0.18);
}

/* ── Hero ─────────────────────────────────────── */
.contact-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 14px;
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
}

.contact-hero h1 {
  font-size: clamp(24px, 4vw, 38px);
  font-weight: 800;
  color: var(--text-1);
  letter-spacing: -0.8px;
  line-height: 1.2;
}

.contact-hero h1 .accent { color: var(--purple); }

.contact-hero p {
  font-size: 14.5px;
  color: var(--text-2);
  max-width: 480px;
  line-height: 1.7;
}

/* ── Grid ─────────────────────────────────────── */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 20px;
  animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) 0.1s both;
}

/* ── Form card ────────────────────────────────── */
.form-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 32px;
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  gap: 18px;
  transition: background 0.3s ease, border-color 0.3s ease;
}

.card-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-1);
  margin-bottom: 2px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

/* Fields */
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text-strong);
  transition: color 0.2s;
}

.field.focused label { color: var(--purple); }

.field input,
.field textarea {
  width: 100%;
  padding: 10px 14px;
  border: 1.5px solid var(--border);
  border-radius: 10px;
  font-size: 13.5px;
  color: var(--text-1);
  background: var(--input-bg);
  outline: none;
  transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
  font-family: inherit;
  resize: none;
}

.field input::placeholder,
.field textarea::placeholder { color: var(--placeholder); }

.field input:focus,
.field textarea:focus {
  border-color: var(--purple);
  background: var(--input-bg-focus);
  box-shadow: 0 0 0 3px var(--focus-ring);
}

/* Send button */
.send-btn {
  padding: 11px 22px;
  background: var(--purple);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s, transform 0.15s, box-shadow 0.18s;
  box-shadow: 0 1px 3px rgba(99,91,255,0.4);
  align-self: flex-start;
}

.send-btn:hover:not(:disabled) {
  background: var(--purple-hover);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(99,91,255,0.45);
}
[data-theme="dark"] .send-btn         { box-shadow: 0 1px 3px rgba(139, 133, 255, 0.35); }
[data-theme="dark"] .send-btn:hover:not(:disabled) { box-shadow: 0 4px 12px rgba(139, 133, 255, 0.45); }

.send-btn:disabled { opacity: 0.8; cursor: default; }

.send-btn.sent {
  background: var(--success);
  box-shadow: 0 1px 3px rgba(34,197,94,0.4);
}

.btn-content {
  display: flex;
  align-items: center;
  gap: 7px;
}

.spinner {
  width: 13px;
  height: 13px;
  border: 2px solid rgba(255,255,255,0.4);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

/* ── Info column ──────────────────────────────── */
.info-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: var(--shadow-sm);
  animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both;
  animation-delay: var(--delay);
  transition: transform 0.2s, box-shadow 0.2s, background 0.3s ease, border-color 0.3s ease;
}

.info-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.info-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.info-label {
  display: block;
  font-size: 11px;
  color: var(--text-3);
  font-weight: 500;
  margin-bottom: 2px;
}

.info-value {
  display: block;
  font-size: 12.5px;
  color: var(--text-1);
  font-weight: 600;
  word-break: break-all;
}

/* Social */
.social-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 18px 20px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: background 0.3s ease, border-color 0.3s ease;
}

.social-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-3);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.social-links { display: flex; gap: 8px; }

.social-btn {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background: var(--social-bg);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-2);
  text-decoration: none;
  transition: background 0.18s, color 0.18s, transform 0.18s, border-color 0.18s;
}

.social-btn:hover {
  background: var(--social-bg-hover);
  color: var(--purple);
  border-color: var(--purple);
  transform: translateY(-2px);
}

/* ── Map placeholder ──────────────────────────── */
.map-card {
  position: relative;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 20px;
  height: 140px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  animation: fade-up 0.5s cubic-bezier(0.22,1,0.36,1) 0.2s both;
  display: flex;
  align-items: center;
  color: var(--grid-stroke);  /* drives the SVG pattern stroke */
  transition: background 0.3s ease, border-color 0.3s ease, color 0.3s ease;
}

.map-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.map-inner {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 32px;
}

.map-pin {
  width: 52px;
  height: 52px;
  background: var(--purple-soft);
  color: var(--purple);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  animation: pin-bounce 2s ease-in-out infinite;
}

@keyframes pin-bounce {
  0%,100% { transform: translateY(0); }
  50%      { transform: translateY(-5px); }
}

.map-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.map-text strong {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-1);
}

.map-text span {
  font-size: 12.5px;
  color: var(--text-3);
}

/* ── Animation ────────────────────────────────── */
@keyframes fade-up {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── Responsive ───────────────────────────────── */
@media (max-width: 680px) {
  .contact-grid { grid-template-columns: 1fr; }
  .form-row     { grid-template-columns: 1fr; }
  .contact-page { padding: 28px 16px 60px; }
  .form-card    { padding: 24px 18px; }
}
</style>
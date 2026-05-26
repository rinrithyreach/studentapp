<template>
  <div class="stripe-page">
    <!-- Ambient background orbs -->
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>

    <div class="stripe-card" :class="{ mounted: isMounted }">
      <!-- Header -->
      <div class="card-header anim-item" style="--i: 0">
        <div>
          <h2>Add new student</h2>
          <p class="subtitle">Enter required information to register a new student.</p>
        </div>
      </div>

      <div class="divider anim-item" style="--i: 1"></div>

      <form @submit.prevent="submitForm" autocomplete="off">
        <!-- Section: Account -->
        <div class="section-label anim-item" style="--i: 2">Account credentials</div>
        <div class="form-grid">
          <div class="form-group full anim-item" style="--i: 3">
            <label>Email address</label>
            <div class="input-wrap">
              <svg
                class="input-icon"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                />
                <polyline points="22,6 12,12 2,6" />
              </svg>
              <input type="email" v-model="form.email" placeholder="username@gmail.com" required />
            </div>
          </div>

          <div class="form-group anim-item" style="--i: 4">
            <label>Password</label>
            <div class="input-wrap">
              <svg
                class="input-icon"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
              <input
                :type="showPass ? 'text' : 'password'"
                v-model="form.password"
                placeholder="Min. 8 characters"
                required
              />
              <button type="button" class="eye-btn" @click="showPass = !showPass" tabindex="-1">
                <svg
                  v-if="!showPass"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <svg
                  v-else
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"
                  />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              </button>
            </div>
            <div class="strength-bar" v-if="form.password">
              <div
                class="strength-fill"
                :style="{ width: strengthPercent + '%' }"
                :class="strengthClass"
              ></div>
            </div>
          </div>

          <div class="form-group anim-item" style="--i: 5">
            <label>Confirm password</label>
            <div
              class="input-wrap"
              :class="{
                'match-ok': form.confirm_password && form.password === form.confirm_password,
                'match-err': form.confirm_password && form.password !== form.confirm_password,
              }"
            >
              <svg
                class="input-icon"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M9 12l2 2 4-4" />
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
              <input
                :type="showConfirm ? 'text' : 'password'"
                v-model="form.confirm_password"
                placeholder="Repeat password"
                required
              />
            </div>
          </div>
        </div>

        <!-- Section: Personal Info -->
        <div class="section-label anim-item" style="--i: 6; margin-top: 24px">
          Personal information
        </div>
        <div class="form-grid">
          <div class="form-group anim-item" style="--i: 7">
            <label>First name</label>
            <input type="text" v-model="form.firstName" placeholder="first name" required />
          </div>

          <div class="form-group anim-item" style="--i: 8">
            <label>Last name</label>
            <input type="text" v-model="form.lastName" placeholder="last name" required />
          </div>

          <div class="form-group anim-item" style="--i: 9">
            <label>Gender</label>
            <div class="select-wrap">
              <select v-model="form.gender" required>
                <option value="" disabled>Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              <svg
                class="select-chevron"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>

          <div class="form-group anim-item" style="--i: 10">
            <label>Date of birth</label>
            <input type="date" v-model="form.DateOfBirth" required />
          </div>

          <div class="form-group anim-item" style="--i: 11">
            <label>Marital status</label>
            <div class="select-wrap">
              <select v-model="form.studentStatus" required>
                <option value="" disabled>Select status</option>
                <option value="Single">Single</option>
                <option value="Married">Married</option>
                <option value="Other">Other</option>
              </select>
              <svg
                class="select-chevron"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>

          <div class="form-group anim-item" style="--i: 12">
            <label>Score</label>
            <input
              type="number"
              v-model="form.score"
              placeholder="0 - 100"
              min="0"
              max="100"
              required
            />
          </div>

          <!-- Photo URL field — full width -->
          <div class="form-group full anim-item" style="--i: 13">
            <label>Photo URL</label>
            <div class="input-wrap">
              <svg
                class="input-icon"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <input type="url" v-model="form.photo" placeholder="https://example.com/photo.jpg" />
            </div>
            <!-- Live preview -->
            <div v-if="photoPreviewSrc" class="photo-preview-wrap">
              <img
                :src="photoPreviewSrc"
                class="photo-preview"
                alt="Preview"
                @error="photoError = true"
              />
              <span v-if="photoError" class="photo-error">Invalid image URL</span>
            </div>
          </div>

          <div class="form-group anim-item" style="--i: 14">
            <label>Account Active</label>
            <div class="toggle-wrap">
              <input type="checkbox" id="active-toggle" v-model="form.active" />
              <label for="active-toggle" class="toggle-label"></label>
              <span class="toggle-text">{{ form.active ? 'Yes' : 'No' }}</span>
            </div>
          </div>
        </div>

        <!-- Section: Academic Records -->
        <div class="section-label anim-item" style="--i: 15; margin-top: 24px">
          Academic records — Year 3 Semester 2
        </div>

        <div class="subjects-wrap anim-item" style="--i: 15">
          <div v-for="(row, idx) in form.y3s2" :key="idx" class="subject-card">
            <div class="subject-card-head">
              <span class="subject-num">Subject {{ idx + 1 }}</span>
              <button
                v-if="form.y3s2.length > 1"
                type="button"
                class="remove-subject"
                @click="removeSubject(idx)"
              >
                Remove
              </button>
            </div>
            <div class="subject-grid">
              <div class="form-group full">
                <label>Subject name</label>
                <input type="text" v-model="row.subject" placeholder="e.g. Web Dev" />
              </div>
              <div class="form-group">
                <label>Score</label>
                <input type="number" v-model.number="row.score" placeholder="0 - 100" min="0" max="100" />
              </div>
              <div class="form-group">
                <label>Assignment</label>
                <input type="number" v-model.number="row.assigment" placeholder="0 - 100" min="0" max="100" />
              </div>
              <div class="form-group">
                <label>Midterm</label>
                <input type="number" v-model.number="row.midterm" placeholder="0 - 100" min="0" max="100" />
              </div>
              <div class="form-group">
                <label>Final</label>
                <input type="number" v-model.number="row.final" placeholder="0 - 100" min="0" max="100" />
              </div>
              <div class="form-group">
                <label>Attendance</label>
                <input type="number" v-model.number="row.attendance" placeholder="0 - 100" min="0" max="100" />
              </div>
            </div>
          </div>

          <button type="button" class="add-subject" @click="addSubject">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add subject
          </button>
        </div>

        <!-- Submit -->
        <button type="submit" class="submit-btn anim-item" style="--i: 16" :disabled="isLoading">
          <Transition name="btn-swap" mode="out-in">
            <span v-if="!isLoading" key="label" class="btn-inner">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add student
            </span>
            <span v-else key="spin" class="spinner"></span>
          </Transition>
        </button>
      </form>
    </div>

    <!-- Modal -->
    <Transition name="backdrop-fade">
      <div v-if="popup.show" class="modal-backdrop" @click="closePopup">
        <Transition name="modal-pop" appear>
          <div v-if="popup.show" class="modal-box" @click.stop>
            <div class="modal-icon-ring" :class="popup.type">
              <svg
                v-if="popup.type === 'success'"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <svg
                v-else
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <h3>{{ popup.type === 'success' ? 'Student added' : 'Something went wrong' }}</h3>
            <p>{{ popup.message }}</p>
            <button class="modal-ok" :class="popup.type" @click="closePopup">Got it</button>
          </div>
        </Transition>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { reactive, ref, computed, watch, onMounted } from 'vue'
import { AUTH_API_URL } from '../config/api'

const showPass = ref(false)
const showConfirm = ref(false)
const isLoading = ref(false)
const isMounted = ref(false)
const photoError = ref(false)

onMounted(() => {
  setTimeout(() => (isMounted.value = true), 30)
})

function blankSubject() {
  return {
    subject: '',
    score: 0,
    assigment: 0,
    midterm: 0,
    final: 0,
    attendance: 0,
  }
}

const form = reactive({
  email: '',
  password: '',
  confirm_password: '',
  firstName: '',
  lastName: '',
  gender: '',
  studentStatus: 'Single',
  active: true,
  score: 0,
  DateOfBirth: '',
  photo: '',
  y3s2: [blankSubject()],
})

function addSubject() {
  form.y3s2.push(blankSubject())
}

function removeSubject(idx) {
  form.y3s2.splice(idx, 1)
}

// Reset photo error whenever the URL changes
watch(
  () => form.photo,
  () => {
    photoError.value = false
  },
)

// Only show preview when there's a non-empty URL
const photoPreviewSrc = computed(() => form.photo.trim() || '')

const popup = reactive({ show: false, message: '', type: 'error' })

function getTokenFromResponse(data) {
  return data?.token || data?.accessToken || data?.access_token || data?.jwt || ''
}

function saveAuthToken(token) {
  if (!token) return
  localStorage.setItem('token', token)
  localStorage.setItem('authToken', token)
  localStorage.setItem('accessToken', token)
  localStorage.setItem('access_token', token)
}

/* ── Password strength ───────────────────────────────────── */
const strengthScore = computed(() => {
  const p = form.password
  if (!p) return 0
  let score = 0
  if (p.length >= 8) score++
  if (/[A-Z]/.test(p)) score++
  if (/[a-z]/.test(p)) score++
  if (/\d/.test(p)) score++
  if (/[@$!%*?&]/.test(p)) score++
  return score
})
const strengthPercent = computed(() => (strengthScore.value / 5) * 100)
const strengthClass = computed(() => {
  const s = strengthScore.value
  if (s <= 1) return 'weak'
  if (s <= 3) return 'fair'
  return 'strong'
})

/* ── Popup helpers ───────────────────────────────────────── */
function triggerPopup(message, type = 'error') {
  popup.message = message
  popup.type = type
  popup.show = true
}
function closePopup() {
  popup.show = false
}

/* ── Submit ──────────────────────────────────────────────── */
async function submitForm() {
  if (form.password !== form.confirm_password) {
    triggerPopup('Passwords do not match.', 'error')
    return
  }

  isLoading.value = true

  try {
    const payload = {
      email: form.email,
      password: form.password,
      firstName: form.firstName,
      lastName: form.lastName,
      gender: form.gender,
      studentStatus: form.studentStatus,
      active: form.active,
      score: Number(form.score),
      DateOfBirth: form.DateOfBirth
        ? new Date(form.DateOfBirth).toISOString()
        : new Date().toISOString(),
    }

    // Only include photo if the user provided a URL
    if (form.photo.trim()) {
      payload.photo = form.photo.trim()
    }

    // Only include subjects that have a name
    const subjects = form.y3s2
      .filter((s) => s.subject.trim())
      .map((s) => ({
        subject: s.subject.trim(),
        score: Number(s.score) || 0,
        assigment: Number(s.assigment) || 0,
        midterm: Number(s.midterm) || 0,
        final: Number(s.final) || 0,
        attendance: Number(s.attendance) || 0,
      }))
    if (subjects.length) {
      payload.y3s2 = subjects
    }

    const response = await fetch(`${AUTH_API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })

    const result = await response.json()

    if (response.ok) {
      const token = getTokenFromResponse(result)
      saveAuthToken(token)
      triggerPopup(
        token
          ? 'Student added successfully! Token saved for delete access.'
          : 'Student added successfully, but the API did not return a token.',
        'success',
      )
      // Reset form
      Object.keys(form).forEach((k) => {
        if (Array.isArray(form[k])) return
        if (typeof form[k] === 'boolean') form[k] = true
        else if (typeof form[k] === 'number') form[k] = 0
        else form[k] = ''
      })
      form.studentStatus = 'Single'
      form.y3s2 = [blankSubject()]
      photoError.value = false
    } else {
      triggerPopup(result.message || result.error || 'Registration failed.', 'error')
    }
  } catch {
    triggerPopup('Server error. Please try again later.', 'error')
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.stripe-page {
  --purple: #635bff;
  --purple-hover: #4f46e5;
  --success: #0da37f;
  --success-light: rgba(13, 163, 127, 0.1);
  --error: #df1b41;
  --error-light: rgba(223, 27, 65, 0.1);
  --warn: #f59e0b;
  --text-1: inherit;
  --text-2: inherit;
  --text-ph: rgba(148, 163, 184, 0.5);
  --border: inherit;
  --bg: inherit;
  --card-bg: inherit;
  --r: 8px;
  --font: 'SF Pro Display', sans-serif;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);

  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 48px 16px 72px;
  font-family: var(--font);
  overflow-x: hidden;
}

/* ─── Orbs ──────────────────────────────────────────────── */
.orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
  animation: orb-drift 12s ease-in-out infinite alternate;
}
.orb-1 {
  width: 420px;
  height: 420px;
  background: radial-gradient(circle, rgba(99, 91, 255, 0.12), transparent 70%);
  top: -80px;
  left: -100px;
}
.orb-2 {
  width: 320px;
  height: 320px;
  background: radial-gradient(circle, rgba(13, 163, 127, 0.09), transparent 70%);
  bottom: 0;
  right: -60px;
  animation-delay: -6s;
}
@keyframes orb-drift {
  from {
    transform: translate(0, 0) scale(1);
  }
  to {
    transform: translate(30px, 20px) scale(1.06);
  }
}

/* ─── Card ──────────────────────────────────────────────── */
.stripe-card {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 560px;
  background: var(--card-bg);
  border-radius: 14px;
  box-shadow:
    0 2px 8px rgba(0, 0, 0, 0.06),
    0 0 0 1px rgba(0, 0, 0, 0.04);
  padding: 32px;
  border: 1px solid var(--border);
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.5s var(--ease-out),
    transform 0.5s var(--ease-out);
}
.stripe-card.mounted {
  opacity: 1;
  transform: translateY(0);
}

.anim-item {
  opacity: 0;
  transform: translateY(10px);
  transition:
    opacity 0.4s var(--ease-out),
    transform 0.4s var(--ease-out);
  transition-delay: calc(var(--i) * 45ms + 150ms);
}
.stripe-card.mounted .anim-item {
  opacity: 1;
  transform: translateY(0);
}

/* ─── Header ────────────────────────────────────────────── */
.card-header h2 {
  margin: 0 0 4px;
  font-size: 18px;
  font-weight: 700;
  color: var(--text-1);
}
.subtitle {
  margin: 0;
  font-size: 13px;
  color: var(--text-2);
}
.divider {
  height: 1px;
  background: var(--border);
  margin: 24px -32px;
}
.section-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--text-2);
  margin-bottom: 14px;
}

/* ─── Grid & Inputs ─────────────────────────────────────── */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.form-group.full {
  grid-column: 1 / -1;
}
label {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-1);
}

.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}
.input-icon {
  position: absolute;
  left: 11px;
  color: var(--text-ph);
  pointer-events: none;
}

input,
select {
  width: 100%;
  padding: 9px 12px;
  font-size: 14px;
  border: 1px solid var(--border);
  border-radius: var(--r);
  outline: none;
  transition: 0.2s;
  background: var(--input-bg);
  color: var(--text-1);
  box-sizing: border-box;
}
select {
  appearance: none;
  -webkit-appearance: none;
}
select::-ms-expand {
  display: none;
}
.input-wrap input {
  padding-left: 32px;
}
input:focus,
select:focus {
  border-color: var(--purple);
  box-shadow: 0 0 0 3px rgba(99, 91, 255, 0.18);
}

.eye-btn {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-ph);
  display: flex;
}
.select-wrap {
  position: relative;
}
.select-chevron {
  position: absolute;
  right: 11px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-ph);
  pointer-events: none;
}

/* password match states */
.match-ok input {
  border-color: var(--success);
}
.match-err input {
  border-color: var(--error);
}

/* ─── Strength bar ──────────────────────────────────────── */
.strength-bar {
  height: 3px;
  background: var(--border);
  border-radius: 99px;
  overflow: hidden;
  margin-top: 2px;
}
.strength-fill {
  height: 100%;
  transition: 0.4s;
}
.strength-fill.weak {
  background: var(--error);
}
.strength-fill.fair {
  background: var(--warn);
}
.strength-fill.strong {
  background: var(--success);
}

/* ─── Photo preview ─────────────────────────────────────── */
.photo-preview-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
}
.photo-preview {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--border);
  background: var(--inactive-bg, #f3f4f6);
}
.photo-error {
  font-size: 12px;
  color: var(--error);
}

/* ─── Toggle ────────────────────────────────────────────── */
.toggle-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 38px;
}
#active-toggle {
  display: none;
}
.toggle-label {
  width: 40px;
  height: 20px;
  background: #e3e8ef;
  border-radius: 20px;
  position: relative;
  cursor: pointer;
  transition: 0.3s;
  flex-shrink: 0;
}
.toggle-label::after {
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  background: white;
  border-radius: 50%;
  top: 2px;
  left: 2px;
  transition: 0.3s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
#active-toggle:checked + .toggle-label {
  background: var(--success);
}
#active-toggle:checked + .toggle-label::after {
  left: 22px;
}
.toggle-text {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-2);
}

/* ─── Subjects (Academic records) ───────────────────────── */
.subjects-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.subject-card {
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 14px;
  background: rgba(99, 91, 255, 0.03);
}
.subject-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.subject-num {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-2);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.remove-subject {
  background: none;
  border: none;
  color: var(--error);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  padding: 2px 4px;
  transition: opacity 0.2s;
}
.remove-subject:hover {
  opacity: 0.7;
}
.subject-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.add-subject {
  align-self: flex-start;
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: 1px dashed var(--purple);
  color: var(--purple);
  font-size: 13px;
  font-weight: 600;
  padding: 8px 14px;
  border-radius: var(--r);
  cursor: pointer;
  transition: 0.2s;
}
.add-subject:hover {
  background: rgba(99, 91, 255, 0.08);
}

/* ─── Submit ────────────────────────────────────────────── */
.submit-btn {
  width: 100%;
  margin-top: 20px;
  padding: 11px;
  background: var(--purple);
  color: white;
  border: none;
  border-radius: var(--r);
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: 0.2s;
}
.submit-btn:hover:not(:disabled) {
  background: var(--purple-hover);
  transform: translateY(-1px);
}
.btn-inner {
  display: flex;
  align-items: center;
  gap: 8px;
}
.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ─── Modal ─────────────────────────────────────────────── */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(26, 31, 54, 0.55);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-box {
  background: #ffffff;
  border-radius: 16px;
  padding: 36px 32px 28px;
  width: 320px;
  text-align: center;
  border: 1px solid #e3e8ef;
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.12),
    0 0 0 1px rgba(0, 0, 0, 0.04);
}
.modal-box h3 {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 700;
  color: #1a1f36;
}
.modal-box p {
  margin: 0;
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
}
.modal-icon-ring {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 18px;
}
.modal-icon-ring.success {
  background: #d4f5ec;
  color: #0da37f;
}
.modal-icon-ring.error {
  background: #fde8ec;
  color: #df1b41;
}
.modal-ok {
  margin-top: 22px;
  padding: 9px 28px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition:
    opacity 0.2s,
    transform 0.15s;
}
.modal-ok:hover {
  opacity: 0.88;
  transform: translateY(-1px);
}
.modal-ok.success {
  background: #0da37f;
  color: #ffffff;
}
.modal-ok.error {
  background: #df1b41;
  color: #ffffff;
}

/* ─── Transitions ───────────────────────────────────────── */
.backdrop-fade-enter-active,
.backdrop-fade-leave-active {
  transition: opacity 0.25s;
}
.backdrop-fade-enter-from,
.backdrop-fade-leave-to {
  opacity: 0;
}
.modal-pop-enter-active {
  transition:
    transform 0.3s var(--ease-spring),
    opacity 0.25s;
}
.modal-pop-enter-from {
  transform: scale(0.88);
  opacity: 0;
}
.btn-swap-enter-active,
.btn-swap-leave-active {
  transition: opacity 0.15s;
}
.btn-swap-enter-from,
.btn-swap-leave-to {
  opacity: 0;
}
</style>

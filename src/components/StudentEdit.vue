<template>
  <div class="stripe-page">
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>

    <div class="stripe-card" :class="{ mounted: isMounted }">
      <div class="card-header anim-item" style="--i:0">
        <div>
          <h2>Edit Student</h2>
          <p class="subtitle">Modify student profile information.</p>
        </div>
        <button class="go-back-btn" @click="$emit('go-back')">Back to List</button>
      </div>

      <div class="divider anim-item" style="--i:1"></div>

      <div v-if="isFetching" class="loading-state">
        <span class="spinner-dark"></span> Fetching details...
      </div>

      <form v-else @submit.prevent="updateForm" autocomplete="off">
        <div class="form-grid">

          <div class="form-group full anim-item" style="--i:3">
            <label>Email address</label>
            <input type="email" v-model="form.email" required />
          </div>

          <div class="form-group anim-item" style="--i:4">
            <label>First name</label>
            <input type="text" v-model="form.firstName" required />
          </div>

          <div class="form-group anim-item" style="--i:5">
            <label>Last name</label>
            <input type="text" v-model="form.lastName" required />
          </div>

          <div class="form-group anim-item" style="--i:6">
            <label>Gender</label>
            <div class="select-wrap">
              <select v-model="form.gender" required>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              <svg class="select-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
          </div>

          <div class="form-group anim-item" style="--i:7">
            <label>Date of birth</label>
            <input type="date" v-model="form.DateOfBirth" required />
          </div>

          <div class="form-group anim-item" style="--i:8">
            <label>Marital status</label>
            <div class="select-wrap">
              <select v-model="form.studentStatus" required>
                <option value="Single">Single</option>
                <option value="Married">Married</option>
                <option value="Other">Other</option>
              </select>
              <svg class="select-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
          </div>

          <div class="form-group anim-item" style="--i:9">
            <label>Score</label>
            <input type="number" v-model="form.score" min="0" max="100" required />
          </div>

          <!-- Photo URL — full width -->
          <div class="form-group full anim-item" style="--i:10">
            <label>Photo URL</label>
            <div class="input-wrap">
              <svg class="input-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
              <input type="url" v-model="form.photo" placeholder="https://example.com/photo.jpg" />
            </div>
            <div v-if="form.photo.trim()" class="photo-preview-wrap">
              <img
                :src="form.photo.trim()"
                class="photo-preview"
                alt="Preview"
                @error="onPhotoError"
              />
              <span v-if="photoError" class="photo-error-text">Invalid image URL</span>
            </div>
          </div>

          <div class="form-group full anim-item" style="--i:11">
            <label>Account Active</label>
            <div class="toggle-wrap">
              <input type="checkbox" id="edit-active-toggle" v-model="form.active" />
              <label for="edit-active-toggle" class="toggle-label"></label>
              <span class="toggle-text">{{ form.active ? 'Active' : 'Inactive' }}</span>
            </div>
          </div>

        </div>

        <!-- Section: Academic Records -->
        <div class="section-label anim-item" style="--i:12">
          Academic records — Year 3 Semester 2
        </div>

        <div class="subjects-wrap anim-item" style="--i:12">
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

        <button type="submit" class="submit-btn anim-item" style="--i:13" :disabled="isLoading">
          <span v-if="!isLoading" class="btn-inner">Save Changes</span>
          <span v-else class="spinner-white"></span>
        </button>
      </form>
    </div>

    <!-- Modal — uses hardcoded colours to avoid CSS var scoping issues with position:fixed -->
    <Transition name="backdrop-fade">
      <div v-if="popup.show" class="modal-backdrop" @click="closePopup">
        <Transition name="modal-pop" appear>
          <div v-if="popup.show" class="modal-box" @click.stop>
            <div class="modal-icon-ring" :class="popup.type">
              <svg v-if="popup.type === 'success'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <h3 class="modal-title">{{ popup.type === 'success' ? 'Changes saved' : 'Something went wrong' }}</h3>
            <p class="modal-msg">{{ popup.message }}</p>
            <button class="modal-ok" :class="popup.type" @click="closePopup">Got it</button>
          </div>
        </Transition>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { reactive, ref, watch, onMounted } from 'vue'
import { STUDENTS_API_URL } from '../config/api'

const props = defineProps({
  studentId: { type: String, required: true }
})

const emit = defineEmits(['go-back'])

const isLoading  = ref(false)
const isFetching = ref(true)
const isMounted  = ref(false)
const photoError = ref(false)

const API_BASE_URL = STUDENTS_API_URL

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
  email:         '',
  firstName:     '',
  lastName:      '',
  gender:        'Male',
  studentStatus: 'Single',
  active:        true,
  score:         0,
  DateOfBirth:   '',
  photo:         '',
  y3s2:          [blankSubject()]
})

function addSubject() {
  form.y3s2.push(blankSubject())
}

function removeSubject(idx) {
  form.y3s2.splice(idx, 1)
}

const popup = reactive({ show: false, message: '', type: 'error' })

// Reset photo error when URL changes
watch(() => form.photo, () => { photoError.value = false })

onMounted(() => {
  setTimeout(() => (isMounted.value = true), 30)
  fetchStudentData()
})

function onPhotoError() {
  photoError.value = true
}

async function fetchStudentData() {
  isFetching.value = true
  try {
    const response = await fetch(`${API_BASE_URL}/${props.studentId}`)
    if (!response.ok) throw new Error('Failed to load student')

    const result = await response.json()
    const s = result.student || result.data || result

    if (s) {
      form.email         = s.email         || ''
      form.firstName     = s.firstName     || s.first_name || ''
      form.lastName      = s.lastName      || s.last_name  || ''
      form.gender        = s.gender        || 'Male'
      form.studentStatus = s.studentStatus || 'Single'
      form.active        = s.active        ?? true
      form.score         = s.score         ?? 0
      form.photo         = s.photo         || ''
      if (s.DateOfBirth) form.DateOfBirth  = s.DateOfBirth.split('T')[0]

      if (Array.isArray(s.y3s2) && s.y3s2.length) {
        form.y3s2 = s.y3s2.map((sub) => ({
          subject:    sub.subject    || '',
          score:      sub.score      ?? 0,
          assigment:  sub.assigment  ?? 0,
          midterm:    sub.midterm    ?? 0,
          final:      sub.final      ?? 0,
          attendance: sub.attendance ?? 0,
        }))
      }
    }
  } catch (error) {
    console.error('Fetch Error:', error)
    triggerPopup('Failed to load student data.', 'error')
  } finally {
    isFetching.value = false
  }
}

async function updateForm() {
  isLoading.value = true
  try {
    const payload = {
      email:         form.email,
      firstName:     form.firstName,
      lastName:      form.lastName,
      gender:        form.gender,
      studentStatus: form.studentStatus,
      active:        form.active,
      score:         Number(form.score),
      DateOfBirth:   form.DateOfBirth
        ? new Date(form.DateOfBirth).toISOString()
        : new Date().toISOString()
    }
    if (form.photo.trim()) payload.photo = form.photo.trim()

    // Only include subjects that have a name
    payload.y3s2 = form.y3s2
      .filter((s) => s.subject.trim())
      .map((s) => ({
        subject:    s.subject.trim(),
        score:      Number(s.score)      || 0,
        assigment:  Number(s.assigment)  || 0,
        midterm:    Number(s.midterm)    || 0,
        final:      Number(s.final)      || 0,
        attendance: Number(s.attendance) || 0,
      }))

    const response = await fetch(`${API_BASE_URL}/${props.studentId}`, {
      method:  'PUT',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload)
    })

    if (response.ok) {
      triggerPopup('Student updated successfully.', 'success')
    } else {
      const errorData = await response.json()
      triggerPopup(errorData.message || 'Update failed.', 'error')
    }
  } catch {
    triggerPopup('Network error. Please try again.', 'error')
  } finally {
    isLoading.value = false
  }
}

function triggerPopup(message, type) {
  popup.message = message
  popup.type    = type
  popup.show    = true
}

function closePopup() {
  popup.show = false
  if (popup.type === 'success') emit('go-back')
}
</script>

<style scoped>
/* ─── Design Tokens (Light) ─────────────────────────────── */
.stripe-page {
  --purple:        #635bff;
  --purple-hover:  #4f46e5;
  --success:       #0da37f;
  --success-light: #d4f5ec;
  --error:         #df1b41;
  --error-light:   #fde8ec;

  --text-1:        #1a1f36;
  --text-2:        #6b7280;
  --border:        #e3e8ef;
  --border-strong: #c9d0d9;
  --bg:            #f6f8fa;
  --card-bg:       #ffffff;
  --input-bg:      #ffffff;
  --toggle-track:  #dde1e9;
  --toggle-thumb:  #ffffff;

  --shadow-card:   0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04);
  --focus-ring:    rgba(99, 91, 255, 0.16);
  --orb-1-color:   rgba(99, 91, 255, 0.12);
  --orb-2-color:   rgba(13, 163, 127, 0.09);

  --r:        8px;
  --font:     'DM Sans', sans-serif;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);

  position: relative;
  min-height: 100vh;
  background: var(--bg);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 48px 16px;
  font-family: var(--font);
  transition: background 0.3s ease;
}

/* ─── Design Tokens (Dark) ──────────────────────────────── */
[data-theme="dark"] .stripe-page {
  --purple:        #8b85ff;
  --purple-hover:  #a59fff;
  --success:       #34d399;
  --success-light: rgba(52, 211, 153, 0.18);
  --error:         #f87171;
  --error-light:   rgba(248, 113, 113, 0.18);

  --text-1:        #f3f4f6;
  --text-2:        #9ca3af;
  --border:        #2a2f3a;
  --border-strong: #3a4150;
  --bg:            #0f1115;
  --card-bg:       #181b22;
  --input-bg:      #232733;
  --toggle-track:  #2a2f3a;
  --toggle-thumb:  #e5e7eb;

  --shadow-card:   0 2px 8px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.04);
  --focus-ring:    rgba(139, 133, 255, 0.24);
  --orb-1-color:   rgba(139, 133, 255, 0.18);
  --orb-2-color:   rgba(13, 163, 127, 0.14);
}

/* ─── Orbs ──────────────────────────────────────────────── */
.orb { position: fixed; border-radius: 50%; filter: blur(80px); pointer-events: none; z-index: 0; }
.orb-1 { width: 420px; height: 420px; background: radial-gradient(circle, var(--orb-1-color), transparent 70%); top: -80px; left: -100px; }
.orb-2 { width: 320px; height: 320px; background: radial-gradient(circle, var(--orb-2-color), transparent 70%); bottom: 0; right: -60px; }

/* ─── Card ──────────────────────────────────────────────── */
.stripe-card {
  position: relative; z-index: 1;
  width: 100%; max-width: 560px;
  background: var(--card-bg);
  border-radius: 14px;
  box-shadow: var(--shadow-card);
  padding: 32px;
  opacity: 0; transform: translateY(20px);
  transition: opacity 0.5s var(--ease-out), transform 0.5s var(--ease-out), background 0.3s ease;
}
.stripe-card.mounted { opacity: 1; transform: translateY(0); }

/* ─── Animations ────────────────────────────────────────── */
.anim-item { opacity: 0; transform: translateY(10px); transition: opacity 0.4s var(--ease-out), transform 0.4s var(--ease-out); transition-delay: calc(var(--i) * 45ms + 150ms); }
.stripe-card.mounted .anim-item { opacity: 1; transform: translateY(0); }

/* ─── Header ────────────────────────────────────────────── */
.card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.card-header h2 { margin: 0 0 4px; font-size: 18px; font-weight: 700; color: var(--text-1); }
.subtitle { margin: 0; font-size: 13px; color: var(--text-2); }
.go-back-btn { background: none; border: 1px solid var(--border); padding: 6px 14px; border-radius: 6px; font-size: 12px; font-weight: 500; cursor: pointer; color: var(--text-2); transition: background 0.2s, color 0.2s, border-color 0.2s; white-space: nowrap; }
.go-back-btn:hover { background: var(--bg); color: var(--text-1); border-color: var(--border-strong); }

.divider { height: 1px; background: var(--border); margin: 0 -32px 28px; }

/* ─── Form ──────────────────────────────────────────────── */
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-group.full { grid-column: 1 / -1; }
label { font-size: 13px; font-weight: 500; color: var(--text-1); }

/* ─── Inputs ────────────────────────────────────────────── */
input[type='text'],
input[type='email'],
input[type='number'],
input[type='date'],
input[type='url'] {
  width: 100%; padding: 9px 12px; font-size: 14px; font-family: var(--font);
  color: var(--text-1); background: var(--input-bg);
  border: 1px solid var(--border); border-radius: var(--r);
  outline: none; box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.3s;
}
input:focus { border-color: var(--purple); box-shadow: 0 0 0 3px var(--focus-ring); }
[data-theme="dark"] input[type='date']::-webkit-calendar-picker-indicator { filter: invert(1) brightness(0.85); cursor: pointer; }

/* ─── Photo URL input with icon ─────────────────────────── */
.input-wrap { position: relative; display: flex; align-items: center; }
.input-icon { position: absolute; left: 11px; color: var(--text-2); pointer-events: none; }
.input-wrap input { padding-left: 32px; }

/* ─── Photo preview ─────────────────────────────────────── */
.photo-preview-wrap { display: flex; align-items: center; gap: 10px; margin-top: 8px; }
.photo-preview { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; border: 2px solid var(--border); background: #f3f4f6; }
.photo-error-text { font-size: 12px; color: #df1b41; }

/* ─── Select ────────────────────────────────────────────── */
.select-wrap { position: relative; }
select {
  width: 100%; padding: 9px 32px 9px 12px; font-size: 14px; font-family: var(--font);
  color: var(--text-1); background: var(--input-bg);
  border: 1px solid var(--border); border-radius: var(--r);
  outline: none; cursor: pointer; appearance: none; -webkit-appearance: none;
  box-sizing: border-box; transition: border-color 0.2s, box-shadow 0.2s;
}
select:focus { border-color: var(--purple); box-shadow: 0 0 0 3px var(--focus-ring); }
.select-chevron { position: absolute; right: 11px; top: 50%; transform: translateY(-50%); color: var(--text-2); pointer-events: none; }

/* ─── Toggle ────────────────────────────────────────────── */
.toggle-wrap { display: flex; align-items: center; gap: 10px; }
#edit-active-toggle { display: none; }
.toggle-label { display: inline-block; width: 42px; height: 24px; background: var(--toggle-track); border-radius: 999px; position: relative; cursor: pointer; transition: background 0.3s var(--ease-out); flex-shrink: 0; }
.toggle-label::after { content: ''; position: absolute; width: 18px; height: 18px; background: var(--toggle-thumb); border-radius: 50%; top: 3px; left: 3px; transition: transform 0.3s var(--ease-out); box-shadow: 0 1px 4px rgba(0,0,0,0.15); }
#edit-active-toggle:checked + .toggle-label { background: var(--success); }
#edit-active-toggle:checked + .toggle-label::after { transform: translateX(18px); background: #ffffff; }
.toggle-text { font-size: 13px; font-weight: 600; color: var(--text-2); }

/* ─── Section label ─────────────────────────────────────── */
.section-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--text-2);
  margin: 28px 0 14px;
}

/* ─── Subjects (Academic records) ───────────────────────── */
.subjects-wrap { display: flex; flex-direction: column; gap: 12px; }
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
.remove-subject:hover { opacity: 0.7; }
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
  font-family: var(--font);
  padding: 8px 14px;
  border-radius: var(--r);
  cursor: pointer;
  transition: background 0.2s;
}
.add-subject:hover { background: rgba(99, 91, 255, 0.08); }

/* ─── Submit ────────────────────────────────────────────── */
.submit-btn { width: 100%; margin-top: 24px; padding: 11px; background: var(--purple); color: white; border: none; border-radius: var(--r); font-size: 14px; font-weight: 600; font-family: var(--font); cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; transition: background 0.2s, transform 0.2s, box-shadow 0.2s; box-shadow: 0 4px 12px rgba(99,91,255,0.25); }
.submit-btn:hover:not(:disabled) { background: var(--purple-hover); transform: translateY(-1px); box-shadow: 0 6px 16px rgba(99,91,255,0.32); }
.submit-btn:disabled { opacity: 0.7; cursor: not-allowed; }
.btn-inner { display: flex; align-items: center; gap: 8px; }

/* ─── Spinners ──────────────────────────────────────────── */
.spinner-dark {
  display: inline-block; width: 20px; height: 20px;
  border: 2.5px solid var(--border); border-top-color: var(--purple);
  border-radius: 50%; animation: spin 0.6s linear infinite; flex-shrink: 0;
}
.spinner-white {
  display: inline-block; width: 16px; height: 16px;
  border: 2px solid rgba(255,255,255,0.35); border-top-color: #ffffff;
  border-radius: 50%; animation: spin 0.6s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ─── Loading state ─────────────────────────────────────── */
.loading-state { display: flex; align-items: center; justify-content: center; gap: 10px; padding: 48px 0; color: var(--text-2); font-size: 14px; }

/* ═══════════════════════════════════════════════════════════
   MODAL — all values hardcoded; CSS vars on .stripe-page
   do NOT cascade into position:fixed elements reliably.
   ═══════════════════════════════════════════════════════════ */
.modal-backdrop {
  position: fixed; inset: 0;
  background: rgba(26, 31, 54, 0.55);
  backdrop-filter: blur(6px);
  display: flex; align-items: center; justify-content: center;
  z-index: 1000;
}
.modal-box {
  background: #ffffff;
  border-radius: 16px;
  padding: 36px 32px 28px;
  width: 320px;
  text-align: center;
  border: 1px solid #e3e8ef;
  box-shadow: 0 8px 40px rgba(0,0,0,0.14), 0 0 0 1px rgba(0,0,0,0.04);
}
.modal-title {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 700;
  color: #1a1f36;
}
.modal-msg {
  margin: 0;
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
}
.modal-icon-ring {
  width: 54px; height: 54px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 18px;
}
.modal-icon-ring.success { background: #d4f5ec; color: #0da37f; }
.modal-icon-ring.error   { background: #fde8ec; color: #df1b41; }
.modal-ok {
  margin-top: 22px; padding: 9px 28px;
  border: none; border-radius: 8px;
  cursor: pointer; font-size: 14px; font-weight: 600;
  color: #ffffff;
  transition: opacity 0.2s, transform 0.15s;
}
.modal-ok:hover { opacity: 0.88; transform: translateY(-1px); }
.modal-ok.success { background: #0da37f; }
.modal-ok.error   { background: #df1b41; }

/* ─── Transitions ───────────────────────────────────────── */
.backdrop-fade-enter-active, .backdrop-fade-leave-active { transition: opacity 0.25s ease; }
.backdrop-fade-enter-from, .backdrop-fade-leave-to { opacity: 0; }
.modal-pop-enter-active { transition: transform 0.3s cubic-bezier(0.175,0.885,0.32,1.275), opacity 0.25s; }
.modal-pop-enter-from { transform: scale(0.88); opacity: 0; }

/* ─── Responsive ────────────────────────────────────────── */
@media (max-width: 560px) {
  .stripe-page  { padding: 24px 12px; }
  .stripe-card  { padding: 24px; }
  .divider      { margin: 0 -24px 24px; }
  .form-grid    { grid-template-columns: 1fr; }
  .subject-grid { grid-template-columns: 1fr; }
  .form-group.full { grid-column: 1; }
  .card-header  { flex-direction: column; align-items: flex-start; gap: 12px; }
}
</style>

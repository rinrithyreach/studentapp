<template>
  <div class="stripe-page">
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>

    <div class="stripe-card list-card" :class="{ mounted: isMounted }">
      <div class="card-header anim-item" style="--i: 0">
        <div class="header-text">
          <h2>Student Directory</h2>
          <p class="subtitle">Manage all registered students from the database.</p>
        </div>
      </div>

      <div class="divider anim-item" style="--i: 1"></div>

      <div v-if="isLoading" class="loading-state anim-item" style="--i: 2">
        <span class="spinner-dark"></span>
        <p>Loading students...</p>
      </div>

      <div v-else-if="students.length === 0" class="empty-state anim-item" style="--i: 2">
        No students found. Add one to get started!
      </div>

      <div v-else class="table-container anim-item" style="--i: 2">
        <table>
          <thead>
            <tr>
              <th>Photo</th>
              <th>Name</th>
              <th>Email</th>
              <th>Gender</th>
              <th>Date of Birth</th>
              <th>Score</th>
              <th>Marital Status</th>
              <th>Account</th>
              <th class="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="student in students" :key="student._id">
              <!-- Photo -->
              <td>
                <img
                  :src="student.photo || defaultAvatar(student)"
                  :alt="student.firstName"
                  class="student-avatar clickable"
                  title="View profile"
                  @click="openDetails(student)"
                  @error="onImgError($event, student)"
                />
              </td>

              <!-- Name -->
              <td class="font-medium">
                {{ student.firstName }} {{ student.lastName }}
              </td>

              <!-- Email -->
              <td class="text-muted">{{ student.email }}</td>

              <!-- Gender -->
              <td>
                <span class="gender-badge" :class="student.gender?.toLowerCase()">
                  {{ student.gender || '—' }}
                </span>
              </td>

              <!-- Date of Birth -->
              <td class="text-muted">{{ formatDate(student.DateOfBirth) }}</td>

              <!-- Score -->
              <td>
                <span class="score-pill" :class="getScoreClass(student.score)">
                  {{ student.score ?? 0 }}
                </span>
              </td>

              <!-- Marital / Student Status -->
              <td>{{ student.studentStatus || 'Single' }}</td>

              <!-- Active badge -->
              <td>
                <span class="status-badge" :class="student.active ? 'active' : 'inactive'">
                  {{ student.active ? 'Active' : 'Inactive' }}
                </span>
              </td>

              <!-- Actions -->
              <td class="actions text-right">
                <button @click="$emit('edit-student', student._id)" class="action-btn edit">
                  Edit
                </button>
                <button @click="confirmDelete(student)" class="action-btn delete">
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Confirm Delete Modal -->
    <Transition name="backdrop-fade">
      <div v-if="confirmModal.show" class="modal-backdrop" @click="cancelDelete">
        <Transition name="modal-pop" appear>
          <div v-if="confirmModal.show" class="modal-box" @click.stop>
            <div class="modal-icon-ring warn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            </div>
            <h3 class="modal-title">Delete student?</h3>
            <p class="modal-msg">
              Are you sure you want to delete
              <strong>{{ confirmModal.studentName }}</strong>?
              This action cannot be undone.
            </p>
            <div class="modal-actions">
              <button class="modal-cancel" @click="cancelDelete">Cancel</button>
              <button class="modal-ok error" :disabled="isDeleting" @click="doDelete">
                <span v-if="!isDeleting">Delete</span>
                <span v-else class="spinner-white"></span>
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>

    <!-- Student Details Modal -->
    <Transition name="backdrop-fade">
      <div v-if="detailsModal.show" class="modal-backdrop" @click="closeDetails">
        <Transition name="modal-pop" appear>
          <div v-if="detailsModal.show" class="modal-box details-box" @click.stop>
            <button class="modal-close" @click="closeDetails" aria-label="Close">×</button>

            <div class="details-header">
              <img
                :src="detailsModal.student.photo || defaultAvatar(detailsModal.student)"
                :alt="detailsModal.student.firstName"
                class="details-avatar clickable"
                title="Click to enlarge"
                @click="openBigPicture(detailsModal.student)"
                @error="onImgError($event, detailsModal.student)"
              />
              <h3 class="details-name">
                {{ detailsModal.student.firstName }} {{ detailsModal.student.lastName }}
              </h3>
              <p class="details-email">{{ detailsModal.student.email || '—' }}</p>

              <div class="details-badges">
                <span class="gender-badge" :class="detailsModal.student.gender?.toLowerCase()">
                  {{ detailsModal.student.gender || '—' }}
                </span>
                <span class="status-badge" :class="detailsModal.student.active ? 'active' : 'inactive'">
                  {{ detailsModal.student.active ? 'Active' : 'Inactive' }}
                </span>
                <span class="score-pill" :class="getScoreClass(detailsModal.student.score)">
                  Score: {{ detailsModal.student.score ?? 0 }}
                </span>
              </div>
            </div>

            <div class="details-divider"></div>

            <div class="details-grid">
              <div class="details-row">
                <span class="details-label">Date of Birth</span>
                <span class="details-value">{{ formatDate(detailsModal.student.DateOfBirth) }}</span>
              </div>
              <div class="details-row">
                <span class="details-label">Marital Status</span>
                <span class="details-value">{{ detailsModal.student.studentStatus || 'Single' }}</span>
              </div>
              <div class="details-row">
                <span class="details-label">Student ID</span>
                <span class="details-value mono">{{ detailsModal.student._id || '—' }}</span>
              </div>
            </div>

            <!-- Academic records — Y3S2 -->
            <div class="details-section-title">Academic Records — Y3S2</div>
            <div v-if="detailsModal.student.y3s2 && detailsModal.student.y3s2.length" class="subjects-table-wrap">
              <table class="subjects-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Score</th>
                    <th>Assign.</th>
                    <th>Mid</th>
                    <th>Final</th>
                    <th>Att.</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(sub, i) in detailsModal.student.y3s2" :key="sub._id || i">
                    <td class="subj-name">{{ sub.subject || '—' }}</td>
                    <td>{{ sub.score ?? 0 }}</td>
                    <td>{{ sub.assigment ?? 0 }}</td>
                    <td>{{ sub.midterm ?? 0 }}</td>
                    <td>{{ sub.final ?? 0 }}</td>
                    <td>{{ sub.attendance ?? 0 }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p v-else class="subjects-empty">No academic records for this student.</p>

            <button class="modal-ok purple" @click="closeDetails">Close</button>
          </div>
        </Transition>
      </div>
    </Transition>

    <!-- Big Picture Lightbox -->
    <Transition name="backdrop-fade">
      <div v-if="bigPicture.show" class="lightbox-backdrop" @click="closeBigPicture">
        <button class="lightbox-close" @click.stop="closeBigPicture" aria-label="Close">×</button>
        <Transition name="modal-pop" appear>
          <img
            v-if="bigPicture.show"
            :src="bigPicture.student.photo || defaultAvatar(bigPicture.student)"
            :alt="bigPicture.student.firstName"
            class="lightbox-image"
            @click.stop
            @error="onImgError($event, bigPicture.student)"
          />
        </Transition>
      </div>
    </Transition>

    <!-- Result Modal (success / error) -->
    <Transition name="backdrop-fade">
      <div v-if="resultModal.show" class="modal-backdrop" @click="closeResult">
        <Transition name="modal-pop" appear>
          <div v-if="resultModal.show" class="modal-box" @click.stop>
            <div class="modal-icon-ring" :class="resultModal.type">
              <svg v-if="resultModal.type === 'success'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <h3 class="modal-title">{{ resultModal.type === 'success' ? 'Deleted' : 'Failed' }}</h3>
            <p class="modal-msg">{{ resultModal.message }}</p>
            <button class="modal-ok" :class="resultModal.type" @click="closeResult">Got it</button>
          </div>
        </Transition>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { STUDENTS_API_URL } from '../config/api'

defineEmits(['edit-student'])

const students  = ref([])
const isLoading = ref(true)
const isMounted = ref(false)
const isDeleting = ref(false)

const API_BASE_URL = STUDENTS_API_URL

// Confirm delete modal
const confirmModal = reactive({ show: false, studentId: null, studentName: '' })
// Result modal
const resultModal  = reactive({ show: false, type: 'success', message: '' })
// Student details modal
const detailsModal = reactive({ show: false, student: {} })
// Big picture lightbox
const bigPicture   = reactive({ show: false, student: {} })

onMounted(() => {
  setTimeout(() => (isMounted.value = true), 30)
  fetchStudents()
})

/* ── Helpers ──────────────────────────────────────────────── */
function getScoreClass(score) {
  if (score >= 80) return 'excellent'
  if (score >= 50) return 'pass'
  return 'fail'
}

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  })
}

function defaultAvatar(student) {
  const name = encodeURIComponent(`${student.firstName} ${student.lastName}`.trim() || 'S')
  return `https://ui-avatars.com/api/?name=${name}&background=635bff&color=fff&size=80`
}

function onImgError(event, student) {
  event.target.src = defaultAvatar(student)
}

/* ── Fetch ────────────────────────────────────────────────── */
async function fetchStudents() {
  isLoading.value = true
  try {
    const response = await fetch(API_BASE_URL)
    if (!response.ok) throw new Error(`Server error: ${response.status}`)

    const data = await response.json()
    const list = Array.isArray(data) ? data : (data.students || [])

    students.value = list.map((s) => ({
      ...s,
      _id:           s._id || s.id,
      firstName:     s.firstName  || s.first_name  || 'N/A',
      lastName:      s.lastName   || s.last_name   || '',
      email:         s.email      || '',
      gender:        s.gender     || '',
      studentStatus: s.studentStatus || 'Single',
      active:        s.active ?? true,
      score:         s.score      ?? 0,
      DateOfBirth:   s.DateOfBirth || s.dateOfBirth || null,
      photo:         s.photo      || '',
      y3s2:          Array.isArray(s.y3s2) ? s.y3s2 : [],
    }))
  } catch (error) {
    console.error('Error fetching students:', error)
  } finally {
    isLoading.value = false
  }
}

/* ── Delete flow ──────────────────────────────────────────── */
function confirmDelete(student) {
  confirmModal.studentId   = student._id
  confirmModal.studentName = `${student.firstName} ${student.lastName}`.trim()
  confirmModal.show        = true
}

function cancelDelete() {
  confirmModal.show = false
}

function getAuthToken() {
  return localStorage.getItem('token')
    || localStorage.getItem('authToken')
    || localStorage.getItem('accessToken')
    || localStorage.getItem('access_token')
    || ''
}

async function doDelete() {
  isDeleting.value = true
  const token = getAuthToken()
  try {
    const response = await fetch(`${API_BASE_URL}/${confirmModal.studentId}`, {
      method:  'DELETE',
      headers: {
        'Content-Type':  'application/json',
        'Accept':        'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
    })

    confirmModal.show = false

    if (response.ok) {
      students.value = students.value.filter((s) => s._id !== confirmModal.studentId)
      resultModal.type    = 'success'
      resultModal.message = `${confirmModal.studentName} has been removed.`
    } else {
      let msg = 'Delete failed.'
      try { const err = await response.json(); msg = err.message || err.error || msg } catch {}
      resultModal.type    = 'error'
      resultModal.message = msg
    }
  } catch {
    confirmModal.show   = false
    resultModal.type    = 'error'
    resultModal.message = 'Network error. Please try again.'
  } finally {
    isDeleting.value  = false
    resultModal.show  = true
  }
}

function closeResult() {
  resultModal.show = false
}

/* ── Details modal ────────────────────────────────────────── */
function openDetails(student) {
  detailsModal.student = student
  detailsModal.show = true
}

function closeDetails() {
  detailsModal.show = false
}

/* ── Big picture lightbox ─────────────────────────────────── */
function openBigPicture(student) {
  bigPicture.student = student
  bigPicture.show = true
}

function closeBigPicture() {
  bigPicture.show = false
}
</script>

<style scoped>
/* ─── Design Tokens (Light) ─────────────────────────────── */
.stripe-page {
  --purple:        #635bff;
  --purple-hover:  #4f46e5;
  --success:       #0da37f;
  --success-light: #d4f5ec;
  --warn:          #f59e0b;
  --warn-light:    #fef3c7;
  --error:         #df1b41;
  --error-light:   #fde8ec;

  --info:          #0369a1;
  --info-light:    #e0f2fe;

  --male-bg:       #eff6ff;
  --male-fg:       #1d4ed8;
  --female-bg:     #fdf2f8;
  --female-fg:     #9d174d;

  --inactive-bg:   #f3f4f6;
  --inactive-fg:   #6b7280;

  --text-1:        #1a1f36;
  --text-2:        #6b7280;
  --border:        #e3e8ef;
  --bg:            #f6f8fa;
  --card-bg:       #ffffff;
  --shadow-card:   0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04);

  --orb-1-color:   rgba(99, 91, 255, 0.12);
  --orb-2-color:   rgba(13, 163, 127, 0.09);

  --r:        8px;
  --font:     'SF Pro Display', sans-serif;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);

  position: relative;
  min-height: 100vh;
  background: var(--bg);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 48px 16px;
  font-family: var(--font);
  overflow-x: hidden;
  transition: background 0.3s ease, color 0.3s ease;
}

/* ─── Design Tokens (Dark) ──────────────────────────────── */
[data-theme="dark"] .stripe-page {
  --purple:        #8b85ff;
  --purple-hover:  #a59fff;
  --success:       #34d399;
  --success-light: rgba(52, 211, 153, 0.15);
  --warn:          #fbbf24;
  --warn-light:    rgba(251, 191, 36, 0.15);
  --error:         #f87171;
  --error-light:   rgba(248, 113, 113, 0.15);

  --info:          #38bdf8;
  --info-light:    rgba(56, 189, 248, 0.15);

  --male-bg:       rgba(29, 78, 216, 0.15);
  --male-fg:       #93c5fd;
  --female-bg:     rgba(157, 23, 77, 0.15);
  --female-fg:     #f9a8d4;

  --inactive-bg:   #2a2f3a;
  --inactive-fg:   #9ca3af;

  --text-1:        #f3f4f6;
  --text-2:        #9ca3af;
  --border:        #2a2f3a;
  --bg:            #0f1115;
  --card-bg:       #181b22;
  --shadow-card:   0 2px 8px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.04);

  --orb-1-color:   rgba(139, 133, 255, 0.18);
  --orb-2-color:   rgba(13, 163, 127, 0.14);
}

/* ─── Background Orbs ───────────────────────────────────── */
.orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
}
.orb-1 {
  width: 420px; height: 420px;
  background: radial-gradient(circle, var(--orb-1-color), transparent 70%);
  top: -80px; left: -100px;
}
.orb-2 {
  width: 320px; height: 320px;
  background: radial-gradient(circle, var(--orb-2-color), transparent 70%);
  bottom: 0; right: -60px;
}

/* ─── Card ──────────────────────────────────────────────── */
.stripe-card {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1200px;
  background: var(--card-bg);
  border-radius: 14px;
  box-shadow: var(--shadow-card);
  padding: 32px;
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.5s var(--ease-out), transform 0.5s var(--ease-out), background 0.3s ease;
}
.stripe-card.mounted { opacity: 1; transform: translateY(0); }

.anim-item {
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.4s var(--ease-out), transform 0.4s var(--ease-out);
  transition-delay: calc(var(--i) * 45ms + 150ms);
}
.stripe-card.mounted .anim-item { opacity: 1; transform: translateY(0); }

/* ─── Header ────────────────────────────────────────────── */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}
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
  margin: 0 -32px 24px;
}

/* ─── Table ─────────────────────────────────────────────── */
.table-container {
  overflow-x: auto;
  margin: 0 -10px;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

th {
  text-align: left;
  padding: 12px;
  font-weight: 600;
  color: var(--text-2);
  border-bottom: 1px solid var(--border);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;
}

td {
  padding: 12px;
  border-bottom: 1px solid var(--border);
  color: var(--text-1);
  vertical-align: middle;
}

tr:last-child td { border-bottom: none; }

tbody tr { transition: background 0.18s ease; }
tbody tr:hover { background: rgba(99, 91, 255, 0.04); }
[data-theme="dark"] tbody tr:hover { background: rgba(139, 133, 255, 0.08); }

.font-medium { font-weight: 500; }
.text-muted  { color: var(--text-2); font-size: 13px; }
.text-right  { text-align: right; }

/* ─── Avatar ────────────────────────────────────────────── */
.student-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--border);
  display: block;
  background: var(--inactive-bg);
}
.student-avatar.clickable {
  cursor: pointer;
  transition: transform 0.18s var(--ease-out), border-color 0.18s ease, box-shadow 0.18s ease;
}
.student-avatar.clickable:hover {
  transform: scale(1.08);
  border-color: var(--purple);
  box-shadow: 0 0 0 3px rgba(99, 91, 255, 0.18);
}

/* ─── Gender badge ──────────────────────────────────────── */
.gender-badge {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}
.gender-badge.male   { background: var(--male-bg);   color: var(--male-fg); }
.gender-badge.female { background: var(--female-bg);  color: var(--female-fg); }

/* ─── Score pill ────────────────────────────────────────── */
.score-pill {
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 700;
  font-size: 12px;
}
.score-pill.excellent { background: var(--success-light); color: var(--success); }
.score-pill.pass      { background: var(--info-light);    color: var(--info);    }
.score-pill.fail      { background: var(--error-light);   color: var(--error);   }

/* ─── Status badge ──────────────────────────────────────── */
.status-badge {
  padding: 4px 10px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
  white-space: nowrap;
}
.status-badge.active   { background: var(--success-light); color: var(--success); }
.status-badge.inactive { background: var(--inactive-bg);   color: var(--inactive-fg); }

/* ─── Actions ───────────────────────────────────────────── */
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
.action-btn {
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  background: none;
  transition: opacity 0.2s;
  white-space: nowrap;
}
.action-btn:hover { opacity: 0.7; }
.action-btn.edit   { color: var(--purple); }
.action-btn.delete { color: var(--error);  }

/* ─── States ────────────────────────────────────────────── */
.loading-state,
.empty-state {
  text-align: center;
  padding: 60px 0;
  color: var(--text-2);
}

.spinner-dark {
  display: block;
  margin: 0 auto 16px;
  width: 28px;
  height: 28px;
  border: 3px solid var(--border);
  border-top-color: var(--purple);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

/* ═══════════════════════════════════════════════════════════
   MODALS — hardcoded values; CSS vars on .stripe-page
   do NOT cascade reliably into position:fixed elements.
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
  width: 340px;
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
.modal-msg strong { color: #1a1f36; font-weight: 600; }

.modal-icon-ring {
  width: 54px; height: 54px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 18px;
}
.modal-icon-ring.success { background: #d4f5ec; color: #0da37f; }
.modal-icon-ring.error   { background: #fde8ec; color: #df1b41; }
.modal-icon-ring.warn    { background: #fef3c7; color: #d97706; }

/* single "Got it" button */
.modal-ok {
  margin-top: 22px; padding: 9px 28px;
  border: none; border-radius: 8px;
  cursor: pointer; font-size: 14px; font-weight: 600;
  color: #ffffff;
  transition: opacity 0.2s, transform 0.15s;
}
.modal-ok:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
.modal-ok:disabled { opacity: 0.6; cursor: not-allowed; }
.modal-ok.success { background: #0da37f; }
.modal-ok.error   { background: #df1b41; }
.modal-ok.purple  { background: #635bff; }

/* ─── Details modal ─────────────────────────────────────── */
.details-box {
  width: 440px;
  max-width: calc(100vw - 32px);
  max-height: calc(100vh - 64px);
  overflow-y: auto;
  padding: 28px 28px 22px;
  text-align: left;
  position: relative;
}
.modal-close {
  position: absolute;
  top: 10px;
  right: 14px;
  width: 30px;
  height: 30px;
  border: none;
  background: transparent;
  color: #6b7280;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  border-radius: 50%;
  transition: background 0.15s, color 0.15s;
}
.modal-close:hover { background: #f3f4f6; color: #1a1f36; }

.details-header { text-align: center; }
.details-avatar {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #e3e8ef;
  margin: 6px auto 12px;
  display: block;
}
.details-avatar.clickable {
  cursor: zoom-in;
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.18s ease, box-shadow 0.18s ease;
}
.details-avatar.clickable:hover {
  transform: scale(1.06);
  border-color: #635bff;
  box-shadow: 0 0 0 4px rgba(99, 91, 255, 0.18);
}

/* ─── Big Picture Lightbox ──────────────────────────────── */
.lightbox-backdrop {
  position: fixed; inset: 0;
  background: rgba(10, 12, 20, 0.85);
  backdrop-filter: blur(8px);
  display: flex; align-items: center; justify-content: center;
  z-index: 1100;
  cursor: zoom-out;
  padding: 24px;
}
.lightbox-image {
  max-width: min(90vw, 720px);
  max-height: 88vh;
  border-radius: 14px;
  object-fit: contain;
  box-shadow: 0 24px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.08);
  background: #181b22;
  cursor: default;
}
.lightbox-close {
  position: absolute;
  top: 18px; right: 22px;
  width: 42px; height: 42px;
  border: none;
  background: rgba(255,255,255,0.12);
  color: #ffffff;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  border-radius: 50%;
  transition: background 0.18s, transform 0.18s;
  z-index: 1;
}
.lightbox-close:hover {
  background: rgba(255,255,255,0.22);
  transform: scale(1.06);
}
.details-name {
  margin: 0 0 4px;
  font-size: 18px;
  font-weight: 700;
  color: #1a1f36;
}
.details-email {
  margin: 0 0 14px;
  font-size: 13px;
  color: #6b7280;
}
.details-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: center;
  margin-bottom: 4px;
}
.details-divider {
  height: 1px;
  background: #e3e8ef;
  margin: 18px 0 14px;
}
.details-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.details-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-size: 13px;
}
.details-label {
  color: #6b7280;
  font-weight: 500;
}
.details-value {
  color: #1a1f36;
  font-weight: 600;
  text-align: right;
  word-break: break-all;
}
.details-value.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  font-weight: 500;
}

/* ─── Details: academic records ─────────────────────────── */
.details-section-title {
  margin: 18px 0 10px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: #6b7280;
}
.subjects-table-wrap {
  overflow-x: auto;
  border: 1px solid #e3e8ef;
  border-radius: 8px;
}
.subjects-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}
.subjects-table th {
  text-align: left;
  padding: 8px 10px;
  background: #f6f8fa;
  color: #6b7280;
  font-weight: 600;
  font-size: 10.5px;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  white-space: nowrap;
  border-bottom: 1px solid #e3e8ef;
}
.subjects-table td {
  padding: 8px 10px;
  color: #1a1f36;
  border-bottom: 1px solid #eef1f5;
  white-space: nowrap;
}
.subjects-table tr:last-child td { border-bottom: none; }
.subjects-table .subj-name { font-weight: 600; }
.subjects-empty {
  margin: 0;
  font-size: 12px;
  color: #9ca3af;
  padding: 12px;
  text-align: center;
  border: 1px dashed #e3e8ef;
  border-radius: 8px;
}

.details-box .modal-ok {
  display: block;
  width: 100%;
  margin-top: 22px;
}

/* confirm modal two-button row */
.modal-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 22px;
}
.modal-cancel {
  padding: 9px 22px;
  border: 1px solid #e3e8ef;
  border-radius: 8px;
  background: #ffffff;
  color: #6b7280;
  font-size: 14px; font-weight: 600;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.modal-cancel:hover { background: #f6f8fa; border-color: #c9d0d9; color: #1a1f36; }

.spinner-white {
  display: inline-block; width: 15px; height: 15px;
  border: 2px solid rgba(255,255,255,0.35);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

/* ─── Transitions ───────────────────────────────────────── */
.backdrop-fade-enter-active, .backdrop-fade-leave-active { transition: opacity 0.25s ease; }
.backdrop-fade-enter-from,  .backdrop-fade-leave-to      { opacity: 0; }
.modal-pop-enter-active { transition: transform 0.3s cubic-bezier(0.175,0.885,0.32,1.275), opacity 0.25s; }
.modal-pop-enter-from   { transform: scale(0.88); opacity: 0; }
</style>

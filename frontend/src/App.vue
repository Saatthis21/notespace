<script setup>
import { ref, computed, onMounted } from 'vue';

import NoteCard from './components/NoteCard.vue';
import NoteStats from './components/NoteStats.vue';
import SearchBar from './components/SearchBar.vue';
import NoteFormModal from './components/NoteFormModal.vue';
import NoteViewModal from './components/NoteViewModal.vue';
import DeleteConfirmModal from './components/DeleteConfirmModal.vue';

import {
  getNotes,
  createNote,
  updateNote,
  deleteNote
} from './services/noteService.js';

// Application state
const notes = ref([]);
const loading = ref(true);
const error = ref('');
const search = ref('');
const sort = ref('updated');

// Create and edit state
const showNoteForm = ref(false);
const editingNote = ref(null);
const saving = ref(false);
const formError = ref('');

// View state
const viewingNote = ref(null);

// Delete state
const deletingNote = ref(null);
const deleting = ref(false);
const deleteError = ref('');

// Notification state
const successMessage = ref('');

// Search and sorting
const filteredNotes = computed(() => {
  const keyword = search.value.trim().toLowerCase();

  const results = notes.value.filter(note =>
    note.title.toLowerCase().includes(keyword) ||
    note.content.toLowerCase().includes(keyword)
  );

  switch (sort.value) {
    case 'newest':
      return results.sort((a, b) =>
        new Date(b.created_at) - new Date(a.created_at) ||
        b.id - a.id
      );

    case 'oldest':
      return results.sort((a, b) =>
        new Date(a.created_at) - new Date(b.created_at) ||
        a.id - b.id
      );

    case 'az':
      return results.sort((a, b) =>
        a.title.localeCompare(b.title)
      );

    default:
      return results.sort((a, b) =>
        new Date(b.updated_at) - new Date(a.updated_at) ||
        b.id - a.id
      );
  }
});

// Retrieve notes
async function loadNotes() {
  loading.value = true;
  error.value = '';

  try {
    notes.value = await getNotes();
  } catch {
    error.value = 'Unable to load notes. Please try again.';
  } finally {
    loading.value = false;
  }
}

// Open create form
function openCreateModal() {
  editingNote.value = null;
  formError.value = '';
  showNoteForm.value = true;
}

// Open note details
function openViewModal(note) {
  viewingNote.value = note;
}

// Open edit form
function openEditModal(note) {
  viewingNote.value = null;
  editingNote.value = note;
  formError.value = '';
  showNoteForm.value = true;
}

// Close form
function closeNoteForm() {
  showNoteForm.value = false;
  editingNote.value = null;
  formError.value = '';
}

// Create or update note
async function handleSaveNote(payload) {
  if (saving.value) return;

  saving.value = true;
  formError.value = '';

  const isEditing = editingNote.value !== null;

  try {
    if (isEditing) {
      const updatedNote = await updateNote(
        editingNote.value.id,
        payload
      );

      notes.value = notes.value.map(note =>
        note.id === updatedNote.id ? updatedNote : note
      );

      successMessage.value = 'Note updated successfully.';
    } else {
      const createdNote = await createNote(payload);

      notes.value = [createdNote, ...notes.value];
      search.value = '';

      successMessage.value = 'Note created successfully.';
    }

    closeNoteForm();
  } catch {
    formError.value = isEditing
      ? 'Unable to update note. Please try again.'
      : 'Unable to create note. Please try again.';
  } finally {
    saving.value = false;
  }
}

// Open delete confirmation
function openDeleteModal(note) {
  viewingNote.value = null;
  deletingNote.value = note;
  deleteError.value = '';
}

// Close delete confirmation
function closeDeleteModal() {
  if (deleting.value) return;

  deletingNote.value = null;
  deleteError.value = '';
}

// Delete selected note
async function handleDeleteNote() {
  if (deleting.value || !deletingNote.value) return;

  deleting.value = true;
  deleteError.value = '';

  const noteId = deletingNote.value.id;

  try {
    await deleteNote(noteId);

    notes.value = notes.value.filter(note =>
      note.id !== noteId
    );

    deletingNote.value = null;
    successMessage.value = 'Note deleted successfully.';
  } catch {
    deleteError.value = 'Unable to delete note. Please try again.';
  } finally {
    deleting.value = false;
  }
}

onMounted(loadNotes);
</script>

<template>
  <!-- Unified sticky header -->
  <header class="workspace-header">
    <div class="container">

      <div class="workspace-banner">

        <div class="workspace-brand">

          <div class="workspace-brand-icon">
            <i class="bi bi-journal-text" aria-hidden="true"></i>
          </div>

          <div class="workspace-brand-content">

            <span class="workspace-label">
              Your personal workspace
            </span>

            <h1 class="workspace-title">
              NoteSpace
            </h1>

            <p class="workspace-description">
              Capture. Organise. Simplify.
            </p>

          </div>
        </div>

        <button
          type="button"
          class="btn workspace-new-note"
          :disabled="loading || !!error"
          @click="openCreateModal"
        >
          <i class="bi bi-plus-lg me-2" aria-hidden="true"></i>
          New Note
        </button>

      </div>

    </div>
  </header>

  <!-- Main content -->
  <main class="container pt-3 pb-4">

    <!-- Success notification -->
    <div
      v-if="successMessage"
      class="alert alert-success d-flex align-items-center gap-2"
      role="status"
    >
      <i class="bi bi-check-circle-fill" aria-hidden="true"></i>

      <span>{{ successMessage }}</span>

      <button
        type="button"
        class="btn-close ms-auto"
        aria-label="Dismiss notification"
        @click="successMessage = ''"
      ></button>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="text-center py-5" role="status">

      <div class="spinner-border text-primary"></div>

      <p class="mt-3 text-secondary-custom">
        Loading notes...
      </p>

    </div>

    <!-- Error state -->
    <div v-else-if="error" class="alert alert-danger" role="alert">

      <p>{{ error }}</p>

      <button
        class="btn btn-outline-danger"
        @click="loadNotes"
      >
        Try Again
      </button>

    </div>

    <template v-else>

      <!-- Dashboard statistics -->
      <div class="note-stats">
        <NoteStats :notes="notes" />
      </div>

      <!-- Search and sorting -->
      <SearchBar
        v-model="search"
        v-model:sort="sort"
      />

      <!-- Notes section heading -->
      <div
        class="notes-section-heading d-flex justify-content-between
               align-items-center flex-wrap gap-2 mb-3"
      >
        <h2 class="h5 fw-bold mb-0">
          {{ search.trim() ? 'Search Results' : 'My Notes' }}
        </h2>

        <span class="note-count-badge">
          {{ filteredNotes.length }}
          {{ filteredNotes.length === 1 ? 'note' : 'notes' }}
        </span>
      </div>

      <!-- Empty state -->
      <div v-if="notes.length === 0" class="empty-state">

        <i
          class="bi bi-journal-text fs-1 text-secondary"
          aria-hidden="true"
        ></i>

        <h3 class="h5 fw-bold mt-3">
          No notes yet
        </h3>

        <p class="text-secondary-custom">
          Create your first note and start organising your ideas.
        </p>

        <button
          class="btn btn-primary btn-notespace"
          @click="openCreateModal"
        >
          <i class="bi bi-plus-lg me-1" aria-hidden="true"></i>
          Create Your First Note
        </button>

      </div>

      <!-- No search results -->
      <div
        v-else-if="filteredNotes.length === 0"
        class="empty-state"
      >
        <i
          class="bi bi-search fs-1 text-secondary"
          aria-hidden="true"
        ></i>

        <h3 class="h5 fw-bold mt-3">
          No matching notes
        </h3>

        <p class="text-secondary-custom">
          Try a different search keyword.
        </p>

        <button
          class="btn btn-outline-secondary"
          @click="search = ''"
        >
          Clear Search
        </button>

      </div>

      <!-- Note cards -->
      <div v-else class="row g-4">

        <div
          v-for="note in filteredNotes"
          :key="note.id"
          class="col-12 col-md-6 col-lg-4"
        >
          <NoteCard
            :note="note"
            @view="openViewModal"
            @edit="openEditModal"
            @delete="openDeleteModal"
          />
        </div>

      </div>

    </template>

  </main>

  <!-- Note details modal -->
  <NoteViewModal
    v-if="viewingNote"
    :note="viewingNote"
    @close="viewingNote = null"
    @edit="openEditModal"
    @delete="openDeleteModal"
  />

  <!-- Create and edit modal -->
  <NoteFormModal
    v-if="showNoteForm"
    :note="editingNote"
    :saving="saving"
    :error="formError"
    @close="closeNoteForm"
    @save="handleSaveNote"
  />

  <!-- Delete confirmation modal -->
  <DeleteConfirmModal
    v-if="deletingNote"
    :note="deletingNote"
    :deleting="deleting"
    :error="deleteError"
    @close="closeDeleteModal"
    @confirm="handleDeleteNote"
  />
</template>
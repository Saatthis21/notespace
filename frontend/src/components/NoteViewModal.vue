<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

defineProps({
  note: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['close', 'edit', 'delete']);

const dialog = ref(null);

onMounted(() => {
  dialog.value.showModal();
});

onBeforeUnmount(() => {
  dialog.value?.close();
});

function formatDate(date) {
  return new Date(date).toLocaleString('en-MY', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });
}
</script>

<template>
  <dialog
    ref="dialog"
    class="note-dialog"
    aria-labelledby="view-note-heading"
    @cancel.prevent="emit('close')"
  >
    <div class="p-4 border-bottom d-flex align-items-center gap-3">
      <div class="stat-icon stat-primary">
        <i class="bi bi-journal-text" aria-hidden="true"></i>
      </div>

      <div>
        <h2 id="view-note-heading" class="h5 fw-bold mb-1">
          Note Details
        </h2>

        <small class="text-secondary-custom">
          View your complete note
        </small>
      </div>

      <button
        type="button"
        class="btn-close ms-auto"
        aria-label="Close"
        @click="emit('close')"
      ></button>
    </div>

    <div class="p-4">
      <h3 class="h4 fw-bold text-break mb-3">
        {{ note.title }}
      </h3>

      <div
        class="bg-light border rounded-3 p-3 mb-4"
        style="white-space: pre-wrap; overflow-wrap: anywhere;"
      >{{ note.content }}</div>

      <div class="text-secondary-custom small">
        <p class="mb-2">
          <i class="bi bi-calendar-plus me-2"></i>
          Created: {{ formatDate(note.created_at) }}
        </p>

        <p class="mb-0">
          <i class="bi bi-clock me-2"></i>
          Updated: {{ formatDate(note.updated_at) }}
        </p>
      </div>

      <div class="d-flex flex-wrap gap-2 border-top pt-3 mt-4">
        <button
          type="button"
          class="btn btn-outline-danger me-auto"
          @click="emit('delete', note)"
        >
          <i class="bi bi-trash me-1"></i>
          Delete
        </button>

        <button
          type="button"
          class="btn btn-outline-secondary"
          autofocus
          @click="emit('close')"
        >
          Close
        </button>

        <button
          type="button"
          class="btn btn-primary btn-notespace"
          @click="emit('edit', note)"
        >
          <i class="bi bi-pencil-square me-1"></i>
          Edit Note
        </button>
      </div>
    </div>
  </dialog>
</template>
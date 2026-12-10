<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

defineProps({
  note: {
    type: Object,
    required: true
  },
  deleting: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['close', 'confirm']);

const dialog = ref(null);

onMounted(() => {
  dialog.value.showModal();
});

onBeforeUnmount(() => {
  dialog.value?.close();
});
</script>

<template>
  <dialog
    ref="dialog"
    class="note-dialog"
    aria-labelledby="delete-note-heading"
    aria-describedby="delete-note-description"
    @cancel.prevent="!deleting && emit('close')"
  >
    <div class="p-4 border-bottom d-flex align-items-center gap-3">
      <div class="stat-icon bg-danger-subtle text-danger">
        <i class="bi bi-trash" aria-hidden="true"></i>
      </div>

      <div>
        <h2 id="delete-note-heading" class="h5 fw-bold mb-1">
          Delete Note
        </h2>

        <small class="text-secondary-custom">
          Confirm your action
        </small>
      </div>

      <button
        type="button"
        class="btn-close ms-auto"
        aria-label="Close"
        :disabled="deleting"
        @click="emit('close')"
      ></button>
    </div>

    <div class="p-4">
      <p id="delete-note-description">
        Are you sure you want to delete this note?
      </p>

      <div class="bg-light border rounded-3 p-3 mb-3">
        <strong class="text-break">
          {{ note.title }}
        </strong>
      </div>

      <div class="alert alert-danger">
        <i class="bi bi-exclamation-triangle me-2"
           aria-hidden="true"></i>
        This action is permanent and cannot be undone.
      </div>

      <div v-if="error" class="alert alert-danger" role="alert">
        {{ error }}
      </div>

      <div class="d-flex justify-content-end gap-2 border-top pt-3">
        <button
          type="button"
          class="btn btn-outline-secondary"
          :disabled="deleting"
          autofocus
          @click="emit('close')"
        >
          Cancel
        </button>

        <button
          type="button"
          class="btn btn-danger"
          :disabled="deleting"
          @click="emit('confirm')"
        >
          <span
            v-if="deleting"
            class="spinner-border spinner-border-sm me-1"
            aria-hidden="true"
          ></span>

          {{ deleting ? 'Deleting...' : 'Delete Note' }}
        </button>
      </div>
    </div>
  </dialog>
</template>
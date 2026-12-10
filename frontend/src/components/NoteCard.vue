<script setup>
defineProps({
  note: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['view', 'edit', 'delete']);

function formatDate(date) {
  return new Date(date).toLocaleString('en-MY', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });
}
</script>

<template>
  <article class="note-card h-100 d-flex flex-column">

    <div class="note-card-accent"></div>

    <div class="p-4 d-flex flex-column flex-grow-1">

      <!-- Note icon and label -->
      <div class="d-flex align-items-center justify-content-between mb-3">
        <div class="note-type-icon">
          <i class="bi bi-file-earmark-text" aria-hidden="true"></i>
        </div>

        <span class="note-type-badge">
          Note
        </span>
      </div>

      <!-- Note title and preview -->
      <h3 class="h5 fw-bold note-title mb-3">
        {{ note.title }}
      </h3>

      <p class="note-preview text-secondary-custom">
        {{ note.content }}
      </p>

      <!-- Note metadata and actions -->
      <div class="mt-auto">
        <hr>

        <small class="text-secondary-custom">
          <i class="bi bi-clock me-1" aria-hidden="true"></i>
          Updated {{ formatDate(note.updated_at) }}
        </small>

        <div class="d-flex flex-wrap gap-2 mt-3">

          <button
            type="button"
            class="btn btn-sm btn-outline-secondary"
            :aria-label="`View ${note.title}`"
            @click="emit('view', note)"
          >
            <i class="bi bi-eye me-1" aria-hidden="true"></i>
            View
          </button>

          <button
            type="button"
            class="btn btn-sm btn-outline-primary"
            :aria-label="`Edit ${note.title}`"
            @click="emit('edit', note)"
          >
            <i class="bi bi-pencil-square me-1" aria-hidden="true"></i>
            Edit
          </button>

          <button
            type="button"
            class="btn btn-sm btn-outline-danger ms-auto"
            :aria-label="`Delete ${note.title}`"
            @click="emit('delete', note)"
          >
            <i class="bi bi-trash me-1" aria-hidden="true"></i>
            Delete
          </button>

        </div>
      </div>

    </div>
  </article>
</template>
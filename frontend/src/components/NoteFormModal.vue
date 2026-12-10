<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
    note: {
        type: Object,
        default: null
    },
    saving: {
        type: Boolean,
        default: false
    },
    error: {
        type: String,
        default: ''
    }
});

const emit = defineEmits(['close', 'save']);

const dialog = ref(null);

const title = ref(props.note?.title ?? '');
const content = ref(props.note?.content ?? '');

const errors = ref({});

const isEditing = computed(() => props.note !== null);

const hasChanges = computed(() =>
    title.value !== (props.note?.title ?? '') ||
    content.value !== (props.note?.content ?? '')
);

onMounted(() => {
    dialog.value.showModal();
});

onBeforeUnmount(() => {
    if (dialog.value?.open) {
        dialog.value.close();
    }
});

function submitForm() {
    if (props.saving) return;

    errors.value = {};

    if (!title.value.trim()) {
        errors.value.title = 'Title is required.';
    } else if (title.value.trim().length > 100) {
        errors.value.title = 'Title must not exceed 100 characters.';
    }

    if (!content.value.trim()) {
        errors.value.content = 'Content is required.';
    } else if (content.value.trim().length > 5000) {
        errors.value.content = 'Content must not exceed 5000 characters.';
    }

    if (Object.keys(errors.value).length > 0) {
        return;
    }

    emit('save', {
        title: title.value.trim(),
        content: content.value.trim()
    });
}

function requestClose() {
    if (props.saving) return;

    if (
        hasChanges.value &&
        !window.confirm('Discard your unsaved changes?')
    ) {
        return;
    }

    emit('close');
}
</script>

<template>
    <dialog
        ref="dialog"
        class="note-dialog"
        aria-labelledby="note-form-heading"
        @cancel.prevent="requestClose"
        :aria-busy="saving"
    >
        <div class="p-4 border-bottom d-flex align-items-center gap-3">
            <div class="stat-icon stat-primary">
                <i
                    :class="isEditing ? 'bi bi-pencil-square' : 'bi bi-file-earmark-plus'"
                    aria-hidden="true"
                ></i>
            </div>

            <div>
                <h2 id="note-form-heading" class="h5 fw-bold mb-1">
                    {{ isEditing ? 'Edit Note' : 'Create New Note' }}
                </h2>

                <small class="text-secondary-custom">
                    {{ isEditing
                        ? 'Update your existing note.'
                        : 'Capture a new idea or important information.' }}
                </small>
            </div>

            <button
                type="button"
                class="btn-close ms-auto"
                aria-label="Close"
                :disabled="saving"
                @click="requestClose"
            ></button>
        </div>

        <form class="p-4" novalidate @submit.prevent="submitForm">
            <div v-if="error" class="alert alert-danger" role="alert">
                {{ error }}
            </div>

            <!-- Title -->
            <div class="mb-3">
                <label for="note-title" class="form-label fw-semibold">
                    Note Title <span class="text-danger">*</span>
                </label>

                <input
                    id="note-title"
                    v-model="title"
                    type="text"
                    class="form-control"
                    :class="{ 'is-invalid': errors.title }"
                    placeholder="Enter note title..."
                    maxlength="100"
                    :disabled="saving"
                    :aria-invalid="!!errors.title"
                    :aria-describedby="errors.title ? 'title-error' : 'title-count'"
                    required
                    autofocus
                >

                <div
                    v-if="errors.title"
                    id="title-error"
                    class="invalid-feedback"
                >
                    {{ errors.title }}
                </div>

                <small id="title-count" class="text-secondary-custom d-block text-end mt-1">
                    {{ title.length }}/100
                </small>
            </div>

            <!-- Content -->
            <div class="mb-4">
                <label for="note-content" class="form-label fw-semibold">
                    Note Content <span class="text-danger">*</span>
                </label>

                <textarea
                    id="note-content"
                    v-model="content"
                    class="form-control"
                    :class="{ 'is-invalid': errors.content }"
                    placeholder="Write your note here..."
                    rows="6"
                    maxlength="5000"
                    :disabled="saving"
                    :aria-invalid="!!errors.content"
                    :aria-describedby="errors.content ? 'content-error' : 'content-count'"
                    required
                ></textarea>

                <div
                    v-if="errors.content"
                    id="content-error"
                    class="invalid-feedback"
                >
                    {{ errors.content }}
                </div>

                <small id="content-count" class="text-secondary-custom d-block text-end mt-1">
                    {{ content.length }}/5000
                </small>
            </div>

            <div class="d-flex justify-content-end flex-wrap gap-2 border-top pt-3">
                <button
                    type="button"
                    class="btn btn-outline-secondary"
                    :disabled="saving"
                    @click="requestClose"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    class="btn btn-primary btn-notespace"
                    :disabled="saving"
                >
                    <span
                        v-if="saving"
                        class="spinner-border spinner-border-sm me-2"
                        aria-hidden="true"
                    ></span>

                    {{ saving
                        ? 'Saving...'
                        : isEditing ? 'Save Changes' : 'Create Note' }}
                </button>
            </div>
        </form>
    </dialog>
</template>
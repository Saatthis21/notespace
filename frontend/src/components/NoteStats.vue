<script setup>
import { computed } from 'vue';

const props = defineProps({
    notes: {
        type: Array,
        required: true
    }
});

function isToday(date) {
    return new Date(date).toDateString() ===
        new Date().toDateString();
}

const createdToday = computed(() =>
    props.notes.filter(note => isToday(note.created_at)).length
);

const updatedToday = computed(() =>
    props.notes.filter(note => isToday(note.updated_at)).length
);
</script>

<template>
    <div class="row g-3 mb-4">
        <div class="col-12 col-sm-4">
            <div class="stat-card">
                <div class="stat-icon stat-primary">
                    <i class="bi bi-files" aria-hidden="true"></i>
                </div>
                <div>
                    <h3 class="h3 fw-bold mb-0">
                        {{ notes.length }}
                    </h3>
                    <small class="text-secondary-custom">
                        Total Notes
                    </small>
                </div>
            </div>
        </div>

        <div class="col-12 col-sm-4">
            <div class="stat-card">
                <div class="stat-icon stat-success">
                    <i class="bi bi-calendar-plus" aria-hidden="true"></i>
                </div>
                <div>
                    <h3 class="h3 fw-bold mb-0">
                        {{ createdToday }}
                    </h3>
                    <small class="text-secondary-custom">
                        Created Today
                    </small>
                </div>
            </div>
        </div>

        <div class="col-12 col-sm-4">
            <div class="stat-card">
                <div class="stat-icon stat-warning">
                    <i class="bi bi-clock-history" aria-hidden="true"></i>
                </div>
                <div>
                    <h3 class="h3 fw-bold mb-0">
                        {{ updatedToday }}
                    </h3>
                    <small class="text-secondary-custom">
                        Updated Today
                    </small>
                </div>
            </div>
        </div>
    </div>
</template>
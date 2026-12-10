<script setup>
defineProps({
    modelValue: {
        type: String,
        default: ''
    },
    sort: {
        type: String,
        default: 'updated'
    }
});

const emit = defineEmits([
    'update:modelValue',
    'update:sort'
]);
</script>

<template>
    <div class="row g-3 mb-4">
        <div class="col-12 col-md-8">
            <div class="input-group">
                <span class="input-group-text bg-white">
                    <i class="bi bi-search" aria-hidden="true"></i>
                </span>

                <input
                    type="search"
                    class="form-control py-2"
                    placeholder="Search your notes..."
                    aria-label="Search notes"
                    :value="modelValue"
                    @input="emit('update:modelValue', $event.target.value)"
                >
            </div>
        </div>

        <div class="col-12 col-md-4">
            <select
                class="form-select py-2"
                aria-label="Sort notes"
                :value="sort"
                @change="emit('update:sort', $event.target.value)"
            >
                <option value="updated">Recently Updated</option>
                <option value="newest">Newest Created</option>
                <option value="oldest">Oldest Created</option>
                <option value="az">Title A–Z</option>
            </select>
        </div>
    </div>
</template>
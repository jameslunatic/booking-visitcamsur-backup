<script setup lang="ts">
import { t } from '@/utils/i18n';
import { ref, onMounted } from 'vue';

const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;

// Only send Authorization when logged in (never "Bearer null").
function apiHeaders(json = false): Record<string, string> {
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (json) headers['Content-Type'] = 'application/json';
    const token = localStorage.getItem('token');
    if (token) headers.Authorization = `Bearer ${token}`;
    return headers;
}

const comments = ref<any[]>([]);
const loadingComments = ref(true);
const commentsError = ref('');
const newComment = ref('');
const submitting = ref(false);
const submitError = ref('');

// Edit state
const editingIdx = ref<number | null>(null);
const editingContent = ref('');
const editingError = ref('');
const updating = ref(false);

onMounted(() => {
    fetchComments();
});

// TODO: receive props for the comment component
const props = defineProps({
  type: {
    type: String,
    default: ""
},
  id: {
    type: String,
    default: ""
},
user: {
    type: Object,
    default: null,
},
})

// TODO: create real submitComment logic
async function submitComment() {
    if (!newComment.value.trim()) return;
    submitting.value = true;
    submitError.value = '';

    try {
        const res = await fetch(`${API_BASE}/comments`, {
            body: JSON.stringify({
                "content": newComment.value,
                "type": props.type,
                "id": props.id,
            }),
            method: 'POST',
            headers: apiHeaders(true),
        });
        if (!res.ok) throw new Error('Failed post comment');
        const data = await res.json();
        comments.value.unshift(data.data); // list is newest first
        newComment.value = '';
    } catch (e: any) {
        submitError.value = t('comments.addFailed');
    } finally {
        submitting.value = false;
    }
}

async function deleteComment(idx: number, comment: any){
    if (!confirm("Are you sure you want to delete this comment?")) return;
    try {
        const res = await fetch(`${API_BASE}/comments/${comment.id}`, {
            method: 'DELETE',
            headers: apiHeaders(),
        });
        if (!res.ok) throw new Error('Failed to delete comment');
        comments.value.splice(idx, 1);
    } catch (e: any) {
        commentsError.value = t('comments.deleteFailed');
    }   
}

function formatDate(dateString: string): string {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; // fallback if invalid
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

async function fetchComments() {
    loadingComments.value = true;
    commentsError.value = '';
    try {
        const res = await fetch(`${API_BASE}/comments/${props.type}/${props.id}`, {
            headers: apiHeaders(),
        });
        if (!res.ok) throw new Error('Failed to fetch comments');
        const data = await res.json();
        comments.value = data.data;
    } catch (e: any) {
        commentsError.value = t('comments.loadFailed');
    } finally {
        loadingComments.value = false;
    }
}

// Helper to get initials for avatar fallback
function getInitials(name: string) {
    const parts = name.trim().split(' ').filter(Boolean);
    if (parts.length === 0) return '';
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function onImageError(event: Event) {
    const t = event.target as HTMLImageElement;
    if (t) t.src = '/images/logo_blue.png';
}

// Edit comment functions
function editComment(idx: number, comment: any) {
    editingIdx.value = idx;
    editingContent.value = comment.content;
    editingError.value = '';
}

function cancelEdit() {
    editingIdx.value = null;
    editingContent.value = '';
    editingError.value = '';
}

async function updateComment(idx: number, comment: any) {
    if (!editingContent.value.trim()) return;
    updating.value = true;
    editingError.value = '';
    try {
        const res = await fetch(`${API_BASE}/comments/${comment.id}`, {
            method: 'PUT',
            headers: apiHeaders(true),
            body: JSON.stringify({
                content: editingContent.value,
            }),
        });
        if (!res.ok) throw new Error('Failed to update comment');
        const data = await res.json();
        comments.value[idx].content = data.data.content;
        comments.value[idx].updated_at = data.data.updated_at;
        cancelEdit();
    } catch (e: any) {
        editingError.value = t('comments.editFailed');
    } finally {
        updating.value = false;
    }
}

</script>

<template>
<div class="rounded-lg md:rounded-xl bg-white p-3 md:p-4">
    <div v-if="loadingComments">
        <div class="font-semibold text-slate-900 text-base md:text-lg mb-3 md:mb-4">
            &nbsp;
        </div>
        <div>
            <div v-for="n in 2" :key="n" class="flex gap-3 py-3 md:py-4 border-gray-300 border-b last:border-b-0 animate-pulse">
                <!-- Avatar skeleton -->
                <div class="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-100/50"></div>
                <div class="flex-1">
                    <div class="flex items-center gap-2 mb-1">
                        <span class="h-4 md:h-5 w-24 bg-gray-200 rounded"></span>
                        <span class="h-3 w-16 bg-gray-100 rounded"></span>
                    </div>
                    <div class="h-3 md:h-4 w-full bg-gray-100 rounded"></div>
                </div>
            </div>
        </div>
    </div>
    <div v-else>
        
    <div class="font-semibold text-slate-900 text-base md:text-lg mb-3 md:mb-4">{{ $t(comments.length === 1 ? 'comments.countOne' : 'comments.count', { count: comments.length }) }}</div>
        <!-- Submit Comment Section -->
        <div class="mb-4" v-if="props.user">
            <form @submit.prevent="submitComment" class="flex gap-3 items-start">
            <!-- Profile Image (Avatar) -->
            <div class="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm md:text-lg">
                <!-- No avatar for current user, fallback to initials -->
                 <!-- TODO: add yourself -->
                <span>{{ getInitials('You') }}</span>
            </div>
            <!-- Input and Button -->
            <div class="flex-1 flex gap-2 items-start">
                <textarea
                v-model="newComment"
                class="border border-gray-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded-lg p-2 w-full text-sm text-black transition-all outline-none resize-none"
                rows="1"
                :placeholder="$t('comments.writePlaceholder')"
                :disabled="submitting"
                ></textarea>
                <button
                type="submit"
                class="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 disabled:opacity-50 h-fit mt-1"
                :disabled="!newComment.trim() || submitting"
                >
                {{ submitting ? 'posting...' : 'post' }}
                </button>
            </div>
            <div v-if="submitError" class="text-red-500 text-xs mt-1 w-full">{{ submitError }}</div>
            </form>
        </div>
        <!-- User comments -->
        <div v-if="comments.length">
            <div v-for="(comment, idx) in comments" :key="idx" class="flex gap-3 py-3 md:py-4 border-gray-300 border-b last:border-b-0">
                <!-- Avatar -->
                <div class="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm md:text-lg">
                    <span v-if="comment.avatar">
                        <img :src="comment.avatar" alt="avatar" class="w-full h-full object-cover rounded-full" @error="onImageError($event)" />
                    </span>
                    <span v-else>{{ getInitials(comment.user.name) }}</span>
                </div>
                <div class="flex-1">
                    <div class="flex items-center gap-2">
                        <span class="font-semibold text-slate-900 text-sm md:text-base">{{ comment.user.name }}</span>
                        <span class="text-xs text-slate-400">{{ formatDate(comment.updated_at) }}</span>
                    </div>
                    <div v-if="editingIdx === idx">
                        <textarea
                            v-model="editingContent"
                            class="border border-gray-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded-lg p-2 w-full text-sm text-black transition-all outline-none resize-none mt-1"
                            rows="2"
                            :disabled="updating"
                        ></textarea>
                        <div class="flex gap-2 mt-2">
                            <button
                                @click="updateComment(idx, comment)"
                                class="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 disabled:opacity-50"
                                :disabled="!editingContent.trim() || updating"
                            >
                                {{ updating ? $t('common.saving') : $t('common.save') }}
                            </button>
                            <button
                                @click="cancelEdit"
                                class="bg-gray-200 text-gray-700 px-3 py-1 rounded hover:bg-gray-300"
                                :disabled="updating"
                            >
                                {{ $t('actions.cancel') }}
                            </button>
                        </div>
                        <div v-if="editingError" class="text-red-500 text-xs mt-1">{{ editingError }}</div>
                    </div>
                        <div v-else class="text-slate-700 text-xs md:text-sm">{{ comment.content }}</div>
                    <!-- Replies (the API already returns only visible ones) -->
                    <div v-if="comment.replies && comment.replies.length" class="mt-2 space-y-2 border-l-2 border-gray-200 pl-3">
                        <div v-for="reply in comment.replies" :key="reply.id">
                            <div class="flex items-center gap-2">
                                <span class="font-semibold text-slate-900 text-xs md:text-sm">{{ reply.user?.name }}</span>
                                <span class="text-xs text-slate-400">{{ formatDate(reply.updated_at) }}</span>
                            </div>
                            <div class="text-slate-700 text-xs md:text-sm">{{ reply.content }}</div>
                        </div>
                    </div>
                </div>
                <!-- Delete/Edit buttons if current user is the commenter -->
                <div v-if="props.user && comment.user && props.user.id === comment.user.id" class="flex flex-col gap-1 items-stretch">
                    <button
                        v-if="editingIdx !== idx"
                        @click="editComment(idx, comment)"
                        class="text-blue-500 hover:text-blue-700 text-xs md:text-sm px-2 py-1 rounded border border-blue-200 bg-blue-50"
                        :title="$t('comments.editTitle')"
                    >
                        {{ $t('comments.edit') }}
                    </button>
                    <button
                        @click="deleteComment(idx, comment)"
                        class="text-red-500 hover:text-red-700 text-xs md:text-sm px-2 py-1 rounded border border-red-200 bg-red-50"
                        :title="$t('comments.deleteTitle')"
                        :disabled="editingIdx === idx"
                    >
                        {{ $t('comments.delete') }}
                    </button>
                </div>
            </div>
        </div>
    <div v-else class="text-slate-400 text-sm md:text-base">{{ $t('comments.none') }}</div>
    </div>
</div>

</template>
import { reactive } from 'vue';

const state = reactive({
    show: false,
    type: 'info',
    title: '',
    message: ''
});

const triggerToast = (title: string, message: string, type = 'info') => {

    console.log('🔥 GLOBAL TOAST TRIGGERED');

    state.show = false;

    setTimeout(() => {
        state.title = title;
        state.message = message;
        state.type = type;
        state.show = true;

        console.log('📣 STATE UPDATED:', state);
    }, 10);
};

const hideToast = () => {
    state.show = false;
};

export function useToast() {
    return {
        state,
        triggerToast,
        hideToast
    };
}
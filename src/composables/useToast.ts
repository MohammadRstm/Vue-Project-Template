import { reactive, toRefs } from 'vue';

const state = reactive({
    show: false,
    type: 'info',
    title: '',
    message: ''
});

export function useToast() {

    const triggerToast = (
        title : string,
        message : string,
        type = 'info'
    ) => {

        state.title = title;
        state.message = message;
        state.type = type;

        state.show = true;
    };

    return {
        ...toRefs(state),
        triggerToast
    };
}
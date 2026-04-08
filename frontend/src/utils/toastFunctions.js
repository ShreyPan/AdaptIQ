let toastId = 0;
let listeners = [];
let toasts = [];

function emitChange() {
    listeners.forEach((listener) => listener(toasts));
}

export function toast(message, type = 'success', duration = 4000) {
    const id = ++toastId;
    const newToast = { id, message, type, duration };
    toasts = [...toasts, newToast];
    emitChange();

    setTimeout(() => {
        toasts = toasts.filter((t) => t.id !== id);
        emitChange();
    }, duration);

    return id;
}

toast.success = (msg) => toast(msg, 'success');
toast.error = (msg) => toast(msg, 'error', 5000);
toast.info = (msg) => toast(msg, 'info');
toast.warning = (msg) => toast(msg, 'warning');

export function subscribeToToasts(listener) {
    listeners.push(listener);
    return () => {
        listeners = listeners.filter((l) => l !== listener);
    };
}

export function getToasts() {
    return toasts;
}

export function removeToast(id) {
    toasts = toasts.filter((t) => t.id !== id);
    emitChange();
}

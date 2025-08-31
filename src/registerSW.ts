if ('serviceWorker' in navigator) {
window.addEventListener('load', () => {
navigator.serviceWorker
.register('/src/sw.ts', { type: 'module' })
.catch(console.error);
});
}
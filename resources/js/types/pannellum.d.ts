declare module 'pannellum';

interface Window {
    pannellum: {
        viewer: (container: HTMLElement, config: any) => any;
    };
}
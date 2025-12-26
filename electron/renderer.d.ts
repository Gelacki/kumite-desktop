export {};

declare global {
  interface Window {
    electronAPI: {
      checkForUpdates: () => void;
      onUpdateAvailable: (cb: () => void) => void;
      onUpdateDownloaded: (cb: () => void) => void;
    };
  }
}

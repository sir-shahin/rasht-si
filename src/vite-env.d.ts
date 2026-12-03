/// <reference types="vite/client" />

declare module '*.mjs?worker&url' {
  const workerUrl: string;
  export default workerUrl;
}

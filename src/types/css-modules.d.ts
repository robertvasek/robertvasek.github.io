// Tells TypeScript that *.module.css imports are valid
declare module '*.module.css' {
  const classes: { readonly [key: string]: string }
  export default classes
}

// Image file imports
declare module '*.jpg' { const src: string; export default src }
declare module '*.jpeg' { const src: string; export default src }
declare module '*.png' { const src: string; export default src }
declare module '*.webp' { const src: string; export default src }
declare module '*.svg' { const src: string; export default src }

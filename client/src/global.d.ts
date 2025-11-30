// Global type declarations to help TypeScript find JSX and CSS module types
/// <reference types="react" />

declare namespace JSX {
  // Allow any intrinsic elements (div, span, etc.) when React types are present.
  // This file ensures JSX.IntrinsicElements exists in case some tooling can't find @types/react.
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

// Support importing CSS modules without generating type errors
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

// Support plain css imports too (if used anywhere)
declare module '*.css';

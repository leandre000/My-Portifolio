export const sizes = "(min-width: 1100px) 420px, (min-width: 768px) 39vw, min(100vw - 40px, 420px)"
export const portraitSources = [384, 600, 768, 880].map(width => `/portraits/shema-leandre-${width}.avif ${width}w`).join(", ")

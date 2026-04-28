// Promise.allSettled is chosen over Promise.all because a single failure should NOT crash the whole dashboard.
// Array destructuring on the results array cleanly maps each settled result to a variable.
// Fallback values (null / []) are used when a promise failed — UI can render gracefully.
// Errors are collected separately so they can be logged or shown as partial error banners.
// This pattern is a real-world interview favourite — shows understanding of resilient async design.
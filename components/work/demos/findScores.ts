// Made by make_scores.py on 2026-12-25 with CLIP ViT-L/14 on the CPU, using CYO Search's own clip_service.py.
// Each number is the inner product of the unit vectors of a phrase and a picture. Scores follow PICTURES;
// order lists picture numbers from best to worst.
export const PICTURES = ['a07', 'boxJuly', 'canDark', 'startLine', 'dog', 'dumLayers', 'cotton', 'map', 'niwasForm', 'radar', 'jetson', 'simLka'] as const;

export const SEARCHES = [
  { phrase: 'something cooking', scores: [0.120, 0.162, 0.144, 0.134, 0.136, 0.218, 0.154, 0.155, 0.139, 0.112, 0.183, 0.119], order: [5, 10, 1, 7, 6, 2, 8, 4, 3, 0, 11, 9] },
  { phrase: 'a pet by the sea', scores: [0.082, 0.088, 0.094, 0.099, 0.233, 0.114, 0.148, 0.059, 0.085, 0.082, 0.057, 0.074], order: [4, 6, 5, 3, 2, 1, 8, 0, 9, 11, 7, 10] },
  { phrase: 'messy wiring', scores: [0.120, 0.212, 0.171, 0.143, 0.093, 0.127, 0.082, 0.116, 0.105, 0.097, 0.184, 0.106], order: [1, 10, 2, 3, 5, 0, 7, 11, 8, 9, 4, 6] },
  { phrase: 'a place on a map', scores: [0.093, 0.142, 0.133, 0.132, 0.146, 0.162, 0.155, 0.179, 0.130, 0.119, 0.106, 0.119], order: [7, 5, 6, 4, 1, 2, 3, 8, 9, 11, 10, 0] },
  { phrase: 'cartoon office', scores: [0.124, 0.095, 0.057, 0.125, 0.125, 0.131, 0.188, 0.110, 0.111, 0.082, 0.094, 0.106], order: [6, 5, 4, 3, 0, 8, 7, 11, 1, 10, 9, 2] },
  { phrase: 'people at a race', scores: [0.134, 0.099, 0.060, 0.158, 0.098, 0.108, 0.094, 0.145, 0.114, 0.099, 0.091, 0.189], order: [11, 3, 7, 0, 8, 5, 1, 9, 4, 6, 10, 2] },
];

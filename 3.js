const p1 = Promise.resolve('user data');

const p2 = new Promise((_, reject) =>
  setTimeout(() => reject('DB error'), 100)
);

const p3 = new Promise(resolve =>
  setTimeout(() => resolve('analytics'), 200)
);

Promise.all([p1, p2, p3])
  .then(results => console.log('All done:', results))
  .catch(err => console.log('Failed:', err));

console.log('requests sent...');
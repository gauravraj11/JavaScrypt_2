const apis = [
  Promise.resolve({ id: 1, name: 'Alice' }),
  Promise.reject('Network timeout'),
  Promise.resolve({ id: 3, name: 'Charlie' }),
  Promise.reject('Auth failed'),
];

Promise.allSettled(apis).then(results => {
  results.forEach((result, i) => {
    if (result.status === 'fulfilled') {
      console.log(`API ${i+1} OK:`, result.value);
    } else {
      console.log(`API ${i+1} FAILED:`, result.reason);
    }
  });
});
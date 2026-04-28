const p = new Promise((resolve, reject) => {
  console.log('1: executor runs');
    reject('error');  
  resolve('success');
     
  console.log('2: after resolve');
});

p.then(val => {
  console.log('3: then ->', val);
  return 'chained';
})
.then(val => console.log('4: chained ->', val))
.catch(err => console.log('5: catch ->', err));
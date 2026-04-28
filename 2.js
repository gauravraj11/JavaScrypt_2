console.log('A');

const fetchData = () => new Promise(resolve =>
  setTimeout(() => resolve('data'), 0)
);

async function main() {
  console.log('B');
  const result = await fetchData();
  console.log('C ->', result);
  return 'done';
}

main().then(v => console.log('D ->', v));
console.log('E');
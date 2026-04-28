
function task(n, delay) {
  return new Promise( (resolve, reject) => {
    setTimeout( ( ) => {
                    console.log(`Task ${n} done`);
      resolve(n * 10);
    }, delay);
  });
}
async function runParallel ( ) {
            console.time("Parallel");

  const results = await Promise.all ( [
    task(1, 1000),
    task(2, 2000),
    task(3, 3000)
  ] );

  console.log("Results:", results);
  console.timeEnd("Parallel");
}
runParallel();

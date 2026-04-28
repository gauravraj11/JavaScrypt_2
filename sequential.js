function task(n, delay) {
  return new Promise( (resolve, reject) => {
    setTimeout( ( ) => {
                    console.log(`Task ${n} done`);
      resolve(n * 10);
    }, delay);
  });
}

async function runSequential( ) {
        console.time("Sequential");
  const r1 = await task(1, 1000);
  const r2 = await task(2, 2000);
  const r3 = await task(3, 3000);

  console.log("Results:", [r1, r2, r3]);
        console.timeEnd("Sequential");
}

runSequential();

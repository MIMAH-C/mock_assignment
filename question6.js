

for (let i = 1; i <= 10; i++) {
  if (i === 5) continue;
  if (i === 8) break;
  console.log(i);
}

/* with the continue statement, 5 will not be printed since 
the current iteration is skipped when i===5*/

/*with the break statement the loop will break when i===8*/


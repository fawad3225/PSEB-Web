// for (let i = 5; i >= 0; i--) {
//   document.writeln(`<br>`);
//   for (j = 0; j < i; j++) {
//     document.writeln("*");
//   }
// }

// for (let i = 0; i <= 5; i++) {
//   document.writeln(`<br>`);
//   for (j = 0; j < i; j++) {
//     document.writeln("*");
//   }
// }

for (let i = 5; i >= 0; i++) {
  for (let j = 0; j < i; j++) {
    document.writeln(" ");
  }
  document.writeln("*");
}

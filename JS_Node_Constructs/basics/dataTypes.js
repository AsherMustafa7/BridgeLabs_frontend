// JavaScript Data Types & typeof Demonstration
let val;
console.log("1. undefined:", val, "->", typeof val);

val = 0;
console.log("2. number:", val, "->", typeof val);

val = 10n;
console.log("3. bigint:", val, "->", typeof val);

val = true;
console.log("4. boolean:", val, "->", typeof val);

val = "foo";
console.log("5. string:", val, "->", typeof val);

val = Symbol("id");
console.log("6. symbol:", val.toString(), "->", typeof val);

val = Math;
console.log("7. object (Math):", typeof val);

val = null;
console.log("8. null (known JS quirk -> object):", val, "->", typeof val);

val = function sayHi() {
  return "Hi";
};
console.log("9. function:", typeof val);

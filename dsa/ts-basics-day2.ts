//const = a value that cannot be reassigned.//used 90% of the time.
//let = a value that can change later.
const role: string = "Software Engineer";
let daysCompleted: number = 1;
const isReady: boolean = true;

console.log(role, "-Day", daysCompleted, "Ready:", isReady);
const browsers: string[] = ["chromium", "firefox"];
console.log("1.Initial List", browsers);
browsers.push("webkit");
console.log("2.Updated list", browsers);
const lastBrowser = browsers.pop();
console.log("3. Popped Item", lastBrowser);
console.log("4. Remaining List", browsers);

for (const browser of browsers) {
  console.log("Running test on", browser);
}

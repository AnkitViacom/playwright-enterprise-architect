// 1. Set<T>: Stores ONLY unique values (automatically drops duplicates)
const rawTags: string[] = ["@smoke", "@regression", "@smoke", "@api", "@api"];
const uniqueTags = new Set<string>(rawTags);

uniqueTags.add("@e2e");
console.log("Unique tags count:", uniqueTags.size);
console.log("Has @smoke?", uniqueTags.has("@smoke"));
console.log("As clean array", [...uniqueTags]);

// 2. Map<K, V>: Fast key -> value lookup table
const statusCodes = new Map<string, number>();
statusCodes.set("OK", 200);
statusCodes.set("unauthorized", 401);
statusCodes.set("NOT_FOUND", 404);

console.log("Code for OK", statusCodes.get("ok"));
console.log("Has FORBIDDEN?", statusCodes.has("FORBIDDEN"));

for (const [label, code] of statusCodes) {
  console.log(`${label} => ${code}`);
}

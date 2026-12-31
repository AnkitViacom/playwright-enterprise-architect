//Given two strings s and t, return true if t is an anagram
// of s (uses exact same characters the exact same
// numbers of times), and false otherwise.
function isAnagram(s: string, t: string): boolean {
  if (s.length != t.length) {
    return false;
  }
  const counts = new Map<string, number>();
  //count every character in s
  for (const char of s) {
    counts.set(char, (counts.get(char) ?? 0) + 1);
  }
  for (const char of t) {
    const current = counts.get(char);
    if (!current) {
      return false;
    }
    counts.set(char, current - 1);
  }

  return true;
}
console.log(isAnagram("anagram", "nagaram"));
console.log(isAnagram("rat", "car"));

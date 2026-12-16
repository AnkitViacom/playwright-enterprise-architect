function isValidParentheses(s:string):boolean{
const stack:string[] =[];
if(s.length<2)return false;
    
    }
}





}
console.log(isValidParentheses("()")); // true
console.log(isValidParentheses("()[]{}")); // true
console.log(isValidParentheses("(]")); // false     
console.log(isValidParentheses("([)]")); // false
console.log(isValidParentheses("{[]}")); // true
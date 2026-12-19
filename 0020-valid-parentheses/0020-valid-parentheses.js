/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    if(s.length % 2 === 1) return false;
    const stack = [];
    const map = new Map();
    map.set("(", ")");
    map.set("[", "]");
    map.set("{", "}");
    for(let i = 0; i < s.length; i++){
        const c = s[i];
        if(map.has(c)){
            stack.push(c)
        }else{
            const top = stack[stack.length -1];
            if(map.get(top) === c){
                stack.pop()
            }else{
                return false
            }
        }
    }
    return stack.length === 0
};
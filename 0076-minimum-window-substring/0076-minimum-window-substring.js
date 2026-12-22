/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
var minWindow = function(s, t) {
    let l = 0, r = 0;
    const need = new Map() //how many for each charater?
    for(c of t){
        need.set(c, need.has(c) ? need.get(c) + 1 : 1)
    }
    let needType = need.size;
    let res = "";
    while(r < s.length){
        const ch = s[r];
        if(need.has(ch)){
            need.set(ch, need.get(ch) -1);
            if(need.get(ch) === 0) needType -= 1;
        }
        while(needType === 0){
            const newRes = s.substring(l, r+1);
            if(!res || newRes.length < res.length) res = newRes;
            const ch2 = s[l];
            if(need.has(ch2)){
                need.set(ch2, need.get(ch2)+1)
                if(need.get(ch2) === 1) needType +=1;
            }
            l++;
        }
        r++
    }
    return res
};
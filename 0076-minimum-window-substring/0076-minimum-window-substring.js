/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
var minWindow = function(s, t) {
    let l = 0, r = 0;
    const map = new Map();
    //每个字符需要几个
    for(c of t){
        map.set(c, map.has(c) ? map.get(c) + 1: 1)
    }
    let needType = map.size;
    let result =""; 
    while(r < s.length){
        const c = s[r];
        //如果这个字符在这个需求列表中（map）
        if(map.has(c)){
            map.set(c, map.get(c) -1) //把这个需求-1
            if(map.get(c) === 0) needType -=1 
        }
        while(needType === 0){
            const newRes = s.substring(l, r+1);
            if(!result || newRes.length < result.length) result = newRes
            const c1 = s[l];
            if(map.has(c1)){
                map.set(c1, map.get(c1) + 1)
                if(map.get(c1) === 1) needType +=1
            }
            l++;
        }
        r++;
    }
    return result 
};


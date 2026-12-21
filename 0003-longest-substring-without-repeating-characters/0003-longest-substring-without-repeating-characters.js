/**
 * @param {string} s
 * @return {number}
 */

//sliding window
var lengthOfLongestSubstring = function(s) {
    let l = 0;
    let result =0//记录最大窗口的长度的较大值
    const map = new Map()
    for(let r = 0; r < s.length; r++){
        if(map.has(s[r]) && map.get(s[r]) >= l){
            l = map.get(s[r]) + 1
        }
        //r-1+1: 当前窗口有几个字符, 输出结果
        result = Math.max(result, r - l+ 1)
        map.set(s[r], r)
    }
    return result
};

//time comp: O(n), for loop for s array
//space comp: O(min(n, k)), k is the charset size， n for s, charset is fixed, so the map size is bounded by 
//contants. that's make it O(1)
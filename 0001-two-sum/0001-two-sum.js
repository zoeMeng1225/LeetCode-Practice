/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    const map = new Map()
    for(let [index, num] of nums.entries()){
        const n = target-num
       if(map.has(n)){
        return [map.get(n), index]
       }else{
        map.set(num,index)
       }
    }
};

//time comp: O(n), loop through nums, Map has/set/get are O(1) average
//space comp: O(n), create a new map for store the index and num
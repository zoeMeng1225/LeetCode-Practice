/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    const map = new Map()
    const result = []
    for(let [index, num] of nums.entries()){
       if(map.has(target-num)){
        return [map.get(target-num), index]
       }else{
        map.set(num,index)
       }
    }

    console.log(map)
};
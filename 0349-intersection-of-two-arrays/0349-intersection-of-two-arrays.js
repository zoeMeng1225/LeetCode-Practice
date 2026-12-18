/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) {

    const map = new Map(nums1.map(num => [num,num]));
    let result = []
    for(let num of nums2){
        if(map.has(num)){
            result.push(num);
            map.delete(num)
        }
    }
    
    return result
};

//time comp: O(m+n): nums1 and nums2
//space comp: O(m): worst case the map stores all m elements of nums1 (when all are unique)
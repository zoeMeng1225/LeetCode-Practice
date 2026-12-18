/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) {
    // //time comp: O(m*n); num2 + num1
    // const intersection = new Set(nums1.filter(item => nums2.includes(item)))
    // return [...intersection]

    //time comp: O(n+m):set2 O(m), filter nums1 with O(1), lookups O(n)
    //space comp: set2 O(m), filter array + result O(n)
    const set2 = new Set(nums2) 
    const result = new Set(nums1.filter(item => set2.has(item)))
    return [...result]

};
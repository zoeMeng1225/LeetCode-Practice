/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function(head) {
    console.log(head)
   //Double points 
   let p1 = head;
   let p2 = null
   while(p1){
    const temp = p1.next
    p1.next = p2
    p2 = p1;
    p1 = temp
   }
   return p2
};

//time comp: O(n)
//space comp: O(1)

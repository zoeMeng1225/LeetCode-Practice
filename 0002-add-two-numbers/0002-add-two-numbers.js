/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function(l1, l2) {
    //create a new node for store the result 
    let l3 = new ListNode(0);
    //declear two varibles for l1, l2 and l3 as points
    let p1 = l1;
    let p2 = l2;
    let p3 = l3;
    let carry = 0; 
    //loop through l1 and l2
    while(p1 || p2){
        //the part for handle addition of each digital
        //find the current value for l1 and l2
        //consider if l1 or l2 either shorter, if current digial no a number, just return 0
        const v1 = p1 ? p1.val: 0;
        const v2 = p2 ? p2.val : 0;
        let sum = v1 + v2 + carry;
        carry = Math.floor(sum/ 10); //for decade place
        //for one place
        p3.next = new ListNode(sum % 10)

        //after made addition, just move next node
        if(p1) p1 = p1.next;
        if(p2) p2 = p2.next;
        p3 = p3.next;
    }

    //check if the there are one carry left, check if carry 0 or 1
    if(carry) p3.next = new ListNode(carry)
    return l3.next;
    
};
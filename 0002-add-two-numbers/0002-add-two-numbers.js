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
    //create a new list for store the result;
    const l3 = new ListNode(0);
    let p1 = l1;
    let p2 = l2;
    let p3 = l3;
    let carry = 0;//进位
    while(p1 || p2){
        //check if p1 or p2 is null(less digital than another)
        const v1 = p1 ? p1.val : 0;
        const v2 = p2 ? p2.val : 0;
        const sum = v1+ v2+ carry;
        carry = Math.floor(sum / 10);
        p3.next = new ListNode(sum % 10) //个位数追加， mod获得的余数
        if(p1) p1 = p1.next;
        if(p2) p2 = p2.next;
        p3 = p3.next
    }
    if(carry) p3.next = new ListNode(carry)
    return l3.next
};
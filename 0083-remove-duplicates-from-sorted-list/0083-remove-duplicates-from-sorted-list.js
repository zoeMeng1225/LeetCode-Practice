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
var deleteDuplicates = function(head) {
    let p = head;
    while(p && p.next){
        if(p.val === p.next.val){
            p.next = p.next.next //remove the duplicate, stay to check the next next
        }else{
              p = p.next //if two value not equal, then move forward
        }
    }
    return head
};

//Time comp: O(n), while loop, each node is visited at most once
//space: O(1) only one pointer, no extra structure
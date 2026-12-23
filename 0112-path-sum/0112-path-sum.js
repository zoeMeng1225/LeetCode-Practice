/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {boolean}
 */
var hasPathSum = function(root, targetSum) {
    if(!root) return false;
    const dfs = (n, sum) => {
       if(!n.left && !n.right) return sum === targetSum;
         
       const left = n.left ? dfs(n.left, sum + n.left.val): false
       if(left) return true; //if the find out on the left
       return n.right ? dfs(n.right, sum + n.right.val): false
    }

    return dfs(root, root.val)
};

//time comp: O(n);
//space comp: O(h)
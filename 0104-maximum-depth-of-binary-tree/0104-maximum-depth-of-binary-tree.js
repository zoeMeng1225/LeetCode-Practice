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
 * @return {number}
 */
var maxDepth = function(root) {
    let maxDep = 0;
    const dfs = (n,level) => {
        if(!n) return 
        if(!n.left && !n.right) maxDep = Math.max(maxDep, level)
        dfs(n.left, level+1)
        dfs(n.right, level+1)
    }
    dfs(root, 1)
    return maxDep
};
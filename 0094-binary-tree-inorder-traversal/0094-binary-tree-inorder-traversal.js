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
 * @return {number[]}
 */
 //dfs
var inorderTraversal = function(root) {
    let res = []
    const dfs = (n) => {
        if(!n) return;
        dfs(n.left)
        res.push(n.val)
        dfs(n.right)
    }
    dfs(root)
    return res
};


/**
 * // Definition for a _Node.
 * function _Node(val, neighbors) {
 *    this.val = val === undefined ? 0 : val;
 *    this.neighbors = neighbors === undefined ? [] : neighbors;
 * };
 */

/**
 * @param {_Node} node
 * @return {_Node}
 */
 //dfs approach
var cloneGraph = function(node) {
    if(!node) return;
    const visited = new Map();
    visited.set(node, new Node(node.val)); //clone first node 
    const q = [node]; // put first node
    while(q.length){
        const n = q.shift();
        (n.neighbors || []).forEach(ne => {
            if(!visited.has(ne)){
                q.push(ne)
                visited.set(ne, new Node(ne.val))
            }
            visited.get(n).neighbors.push(visited.get(ne)) // get neighbor node
        })
    }
    return visited.get(node)
};

//time comp: O(n)
//space: O(n)
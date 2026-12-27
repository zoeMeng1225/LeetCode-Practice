/**
 * @param {number[][]} heights
 * @return {number[][]}
 */
var pacificAtlantic = function(heights) {
    if(!heights || !heights[0]) return []

    const m = heights.length; //number of row
    const n = heights[0].length; //number of column
    //record to matric of flow to Pacific 
    const PacFlow = Array.from({length:m}, () => new Array(n).fill(false));
    //record to matric of flow to Atlantic 
    const AtlFlow = Array.from({length:m}, () => new Array(n).fill(false));

    //matric of current node 
    // r, c: row and colomn, flow: current flow
    const dfs = (r, c, flow) => {
        flow[r][c] = true;
        //node of up,down,left and right，got the  adjacent node by  loop thought,
        //nr, nc: next node of row and colomn
        [[r-1, c], [r+1, c], [r, c -1], [r, c+1]].forEach(([nr, nc]) => {
            if(    
                //keep in the matric
                nr >= 0 && nr < m &&
                nc >= 0 && nc < n && 
                //make sure node hasn't been visited, be sure endless loop
                !flow[nr][nc] &&
                //be sure upstream
                heights[nr][nc] >= heights[r][c])
                {
                    dfs(nr,nc, flow)
            }
        })
    }

   // start from the coastlines and walk upstream
    for(let r = 0; r< m; r++){
        dfs(r, 0, PacFlow) // left edge touches the Pacific
        dfs(r, n-1, AtlFlow) // right edge touches the Atlantic
    }
    for(let c= 0;c< n; c++){
        dfs(0, c, PacFlow) //top edge touches the Pacific
        dfs(m- 1, c, AtlFlow) // bottom edge touches the Atlantic
    }

    // collect cells that can reach both oceans
    const res = [];
    for(let r = 0; r < m; r++){
        for(let c = 0; c< n; c++){
            if(PacFlow[r][c] && AtlFlow[r][c]){
                res.push([r,c])
            }
        }
    }

    return res
};

//time comp: O(m*n)
//space: O(m*n)
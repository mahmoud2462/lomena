function buildGraph(edges){

  let graph = {};

  for(let [u,v] of edges){

    if(!graph[u]) graph[u] = [];
    if(!graph[v]) graph[v] = [];

    graph[u].push(v);
    graph[v].push(u);
  }

  return graph;
}
 
// **


function dfs(graph, node, visited){

  if(visited.has(node)){
    return;
  }

  console.log(node);

  visited.add(node);

  for(let neighbor of graph[node]){
    dfs(graph, neighbor, visited);
  }
}




// **




function bfs(graph, start){

  let visited = new Set();
  let queue = [start];

  visited.add(start);

  while(queue.length > 0){

    let node = queue.shift();

    console.log(node);

    for(let neighbor of graph[node]){

      if(!visited.has(neighbor)){
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
}


// **


function shortestPath(graph, start){

  let queue = [start];
  let visited = new Set();
  let distance = {};

  visited.add(start);
  distance[start] = 0;

  while(queue.length > 0){

    let node = queue.shift();

    for(let neighbor of graph[node]){

      if(!visited.has(neighbor)){
        visited.add(neighbor);
        distance[neighbor] = distance[node] + 1;
        queue.push(neighbor);
      }
    }
  }

  return distance;
}



// **



function hasCycle(graph){

  let visited = new Set();

  function dfs(node, parent){

    visited.add(node);

    for(let neighbor of graph[node]){

      if(!visited.has(neighbor)){
        if(dfs(neighbor, node)){
          return true;
        }
      }

      else if(neighbor !== parent){
        return true;
      }
    }

    return false;
  }

  for(let node in graph){
    if(!visited.has(node)){
      if(dfs(node, null)){
        return true;
      }
    }
  }

  return false;
}




// ****




function hasCycleDirected(graph){

  let visited = new Set();
  let pathSet = new Set();

  function dfs(node){

    if(pathSet.has(node)){
      return true;
    }

    if(visited.has(node)){
      return false;
    }

    visited.add(node);
    pathSet.add(node);

    for(let neighbor of graph[node]){
      if(dfs(neighbor)){
        return true;
      }
    }

    pathSet.delete(node);

    return false;
  }

  for(let node in graph){
    if(dfs(node)){
      return true;
    }
  }

  return false;
}





// ******




while(queue.length){

    let course = queue.shift();

    order.push(course);   // ⭐ store order

    for(let next of graph[course]){

        inDegree[next]--;

        if(inDegree[next] === 0){
            queue.push(next);
        }
    }
}




// ******  MAIN LOGIC OF SORTING MULTIPLE SORTED LISTS   *********



function mergeKLists(lists){

    let heap = [];
    let result = [];

    for(let i = 0 ; i < lists.length ; i++){
        if(lists[i].length > 0){
            insertMin(heap , [lists[i][0] , i , 0]);
        }
    }

    while(heap.length){

        let [val , listI , eleI] = deleteMin(heap);

        result.push(val);

        if(eleI + 1 < lists[listI].length){

            insertMin(
                heap ,
                [
                 lists[listI][eleI+1],
                 listI,
                 eleI+1
                ]
            );
        }
    }

    return result;
}



// ************* back tracing (subset) ******************


function subsets(nums){

    let result = [];

    function backtrack(index , current){

        if(index === nums.length){
            result.push([...current]);
            return;
        }

        current.push(nums[index]);
        backtrack(index + 1 , current);

        current.pop();

        backtrack(index + 1 , current);
    }

    backtrack(0 , []);
    return result;
}




// ************* back tracing (premutation) ******************





function permute(nums){

    let result = [];
    let used = new Array(nums.length).fill(false);

    function backtrack(current){

        if(current.length === nums.length){
            result.push([...current]);
            return;
        }

        for(let i = 0; i < nums.length; i++){

            if(used[i]) continue;

            used[i] = true;
            current.push(nums[i]);

            backtrack(current);

            current.pop();
            used[i] = false;
        }
    }

    backtrack([]);
    return result;
}



// ************* back tracing (combination sum) ******************



function combinationSum(candidates , target){

    let result = [];

    function backtrack(index , current , total){

        if(total === target){
            result.push([...current]);
            return;
        }

        if(total > target || index === candidates.length){
            return;
        }

        // TAKE (reuse same index)
        current.push(candidates[index]);
        backtrack(index , current , total + candidates[index]);

        // UNDO
        current.pop();

        // SKIP
        backtrack(index + 1 , current , total);
    }

    backtrack(0 , [] , 0);
    return result;
}


// ************* back tracing (n queens) ******************



function solveNQueens(n){

    let board = Array.from({length:n},
    ()=>Array(n).fill('.'));

    let result = [];

    function isSafe(row , col){

        for(let i=0;i<row;i++){
            if(board[i][col]==='Q')
                return false;
        }

        for(let i=row-1,j=col-1;i>=0&&j>=0;i--,j--){
            if(board[i][j]==='Q')
                return false;
        }

        for(let i=row-1,j=col+1;i>=0&&j<n;i--,j++){
            if(board[i][j]==='Q')
                return false;
        }

        return true;
    }

    function backtrack(row){

        if(row===n){
            result.push(board.map(r=>r.join('')));
            return;
        }

        for(let col=0;col<n;col++){

            if(isSafe(row,col)){

                board[row][col]='Q';

                backtrack(row+1);

                board[row][col]='.';
            }
        }
    }

    backtrack(0);
    return result;
}





// ************* longest common subsequance (before optmization)  ******************





function LCS_String(text1 , text2){

  let m = text1.length;
  let n = text2.length;

  let dp = Array.from(
    {length: m+1},
    () => new Array(n+1).fill(0)
  );

  for(let i=1;i<=m;i++){
    for(let j=1;j<=n;j++){

      if(text1[i-1] === text2[j-1]){
        dp[i][j] = 1 + dp[i-1][j-1];
      }
      else{
        dp[i][j] = Math.max(
          dp[i-1][j],
          dp[i][j-1]
        );
      }
    }
  }

  let i = m;
  let j = n;
  let result = [];

  while(i>0 && j>0){

    if(text1[i-1] === text2[j-1]){
      result.push(text1[i-1]);
      i--;
      j--;
    }

    else if(dp[i-1][j] > dp[i][j-1]){
      i--;
    }

    else{
      j--;
    }
  }

  return result.reverse().join('');
}




// ************* longest common subsequance (after optmization)  ******************





function LCS(text1, text2){

  let m = text1.length;
  let n = text2.length;

  let prev = new Array(n+1).fill(0);

  for(let i = 1; i <= m; i++){

    let curr = new Array(n+1).fill(0);

    for(let j = 1; j <= n; j++){

      if(text1[i-1] === text2[j-1]){

        curr[j] = 1 + prev[j-1];

      }
      else{

        curr[j] = Math.max(
          prev[j],
          curr[j-1]
        );
      }
    }

    prev = curr;
  }

  return prev[n];
}




// ***********  Longest Increasing Subsequence (LIS)  **************


function LIS(nums){

  let tails = [];

  for(let num of nums){

    let left = 0;
    let right = tails.length;

    while(left < right){

      let mid = Math.floor((left + right)/2);

      if(tails[mid] < num){
        left = mid + 1;
      }
      else{
        right = mid;
      }
    }

    tails[left] = num;
  }

  return tails.length;
}


// ***********  Longest palindrome subsequance (LPS)  **************




function longestPalindrome(s){

  let n = s.length;

  let dp = Array.from(
    {length:n},
    ()=> new Array(n).fill(false)
  );

  let start = 0;
  let maxLen = 1;

  for(let i=0;i<n;i++){
    dp[i][i] = true;
  }

  for(let len=2;len<=n;len++){

    for(let i=0;i<=n-len;i++){

      let j = i+len-1;

      if(s[i] === s[j]){

        if(len === 2){
          dp[i][j] = true;
        }
        else{
          dp[i][j] = dp[i+1][j-1];
        }

        if(dp[i][j] && len > maxLen){
          start = i;
          maxLen = len;
        }
      }
    }
  }

  return s.substring(start , start+maxLen);
}


// ***********  dp with binnary tree  **************




function rob(root){

  function dfs(node){

    if(!node) return [0,0];

    let left = dfs(node.left);
    let right = dfs(node.right);

    let robCurrent =
      node.val +
      left[1] +
      right[1];

    let notRobCurrent =
      Math.max(left[0], left[1]) +
      Math.max(right[0], right[1]);

    return [robCurrent, notRobCurrent];
  }

  let result = dfs(root);

  return Math.max(result[0], result[1]);
}
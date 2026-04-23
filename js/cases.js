

/*                              ****************** case 13  ******************
var romanToInt = function(s) {
    let res = 0;
    const roman = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000
    };

    for (let i = 0; i < s.length - 1; i++) {
        if (roman[s[i]] < roman[s[i + 1]]) {
            res -= roman[s[i]];
        } else {
            res += roman[s[i]];
        }
    }

    return res + roman[s[s.length - 1]];    
};


                             ****************** case 2 ******************



var addTwoNumbers = function(l1, l2) {

  function ListNode(val, next = null) {
    this.val = val;
    this.next = next;
  }

  let dummy = new ListNode(0);
  let current = dummy;
  let carry = 0;

  while (l1 !== null || l2 !== null || carry !== 0) {

    let sum = carry;

    if (l1 !== null) {
      sum += l1.val;
      l1 = l1.next;
    }

    if (l2 !== null) {
      sum += l2.val;
      l2 = l2.next;
    }

    carry = Math.floor(sum / 10);

    current.next = new ListNode(sum % 10);
    current = current.next;
  }

  return dummy.next;
};


                            ****************** case 9 ******************


var isPalindrome = function(x) {
    if (x < 0) {
        return false;
    }

    let reverse = 0;
    let xcopy = x;

    while (x > 0) {
        reverse = (reverse * 10) + (x % 10);
        x = Math.floor(x / 10);
    }

    return reverse === xcopy;    
};

                            ****************** case 14 ******************

var longestCommonPrefix = function(strs) {
    let pref = strs[0];
    let prefLen = pref.length;

    for (let i = 1; i < strs.length; i++) {
        let s = strs[i];
        while (pref !== s.substring(0, prefLen)) {
            prefLen--;
            if (prefLen === 0) {
                return "";
            }
            pref = pref.substring(0, prefLen);
        }
    }

    return pref;    
};




                            ****************** case 20 ******************



                            var isValid = function(s) {

    const stack = [];

    const mapping = {
        ')': '(',
        '}': '{',
        ']': '['
    };

    for (const c of s) {

        if (mapping[c]) {

            if (!stack.length || stack.pop() !== mapping[c]) {
                return false;
            }

        } else {
            stack.push(c);
        }
    }

    return stack.length === 0;
};


=========


var isValid = function(s) {
        const stack = [];
        const mapping = {
            ')': '(',
            '}': '{',
            ']': '['
        };

        for (const c of s) {
            if (Object.values(mapping).includes(c)) {
                stack.push(c);
            } else if (mapping.hasOwnProperty(c)) {
                if (!stack.length || mapping[c] !== stack.pop()) {
                    return false;
                }
            }
        }

        return stack.length === 0;    
};

                            ****************** case 21 ******************



                            var mergeTwoLists = function(list1, list2) {
    let dummy = new ListNode();
    let cur = dummy;

    while (list1 && list2) {
        if (list1.val > list2.val) {
            cur.next = list2;
            list2 = list2.next;
        } else {
            cur.next = list1;
            list1 = list1.next;
        }
        cur = cur.next;
    }

    cur.next = list1 || list2;

    return dummy.next;    
};



                            ****************** case 26 ******************
reanswer this 

var removeDuplicates = function(nums) {
    let k = 1;
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] !== nums[i - 1]) {
            nums[k] = nums[i];
            k++;
        }
    }
    return k;
};

                            
                            ****************** case 35 ******************

                            var searchInsert = function(nums, target) {
    let left = 0;
    let right = nums.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (nums[mid] === target) {
            return mid;
        } else if (nums[mid] > target) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return left;    
};


                            ****************** case memorize function ******************
                           
                          
function memoize(fn){
  const cache = new Map();

  return function(...args){
    const key = JSON.stringify(args);

    if(cache.has(key))
      return cache.get(key);

    const result = fn(...args);
    cache.set(key,result);

    return result;
  }
} 
                           
                           
                            ****************** LCA ******************
                            function LCA(root , p , q){

  if(root === null){
    return null;
  }

  if(root === p || root === q){
    return root;
  }

  let left = LCA(root.left , p , q);
  let right = LCA(root.right , p , q);

  if(left !== null && right !== null){
    return root;
  }

  if(left !== null){
    return left;
  }

  else{
    return right;
  }
}

     IMPORTANT!!                  ****************** LRU caching ******************


                            class Node {
  constructor(key, value){
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {

  constructor(capacity){
    this.capacity = capacity;
    this.map = new Map();

    this.head = new Node(0,0);
    this.tail = new Node(0,0);

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  remove(node){
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  insert(node){
    node.next = this.head.next;
    node.prev = this.head;

    this.head.next.prev = node;
    this.head.next = node;
  }

  get(key){
    if(!this.map.has(key)) return -1;

    let node = this.map.get(key);
    this.remove(node);
    this.insert(node);

    return node.value;
  }

 put(key,value){

  if(this.map.has(key)){
    let node = this.map.get(key);
    node.value = value;
    this.remove(node);
    this.insert(node);
    return;
  }

  let node = new Node(key,value);
  this.insert(node);
  this.map.set(key,node);

  if(this.map.size > this.capacity){
    let lru = this.tail.prev;
    this.remove(lru);
    this.map.delete(lru.key);
  }
}
}
                            ****************** case 4 ******************


var findMedianSortedArrays = function(nums1, nums2) {
    if (nums1.length > nums2.length) {
        return findMedianSortedArrays(nums2, nums1);
    }
    
    let m = nums1.length;
    let n = nums2.length;
    let left = 0, right = m;
    
    while (left <= right) {
        let i = Math.floor((left + right) / 2);
        let j = Math.floor((m + n + 1) / 2) - i;
        
        let maxLeft1 = i === 0 ? -Infinity : nums1[i - 1];
        let minRight1 = i === m ? Infinity : nums1[i];
        
        let maxLeft2 = j === 0 ? -Infinity : nums2[j - 1];
        let minRight2 = j === n ? Infinity : nums2[j];
        
        if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {
            if ((m + n) % 2 === 0) {
                return (Math.max(maxLeft1, maxLeft2) + Math.min(minRight1, minRight2)) / 2;
            } else {
                return Math.max(maxLeft1, maxLeft2);
            }
        } else if (maxLeft1 > minRight2) {
            right = i - 1;
        } else {
            left = i + 1;
        }
    }
};




























*/
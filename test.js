// 1.  Rotate String Comparison 
// Problem: 
// Write a function that checks whether one string is a rotation of another. 
// Rotation means you can shift characters from the start to the end. 
// Input: 

// str1 = "waterbottle"   
// str2 = "erbottlewat"


// function isRotation(str1, str2) {
//     if(str1.length !== str2.length){
//         return false;
//     } else {
//         const str3 = str1 + str1;
//         return str3.includes(str2);
//     }
// }


// const str1 = "waterbottle";
// const str2 = "erbottlewat";
// console.log(isRotation(str1, str2));





// 2. Longest Consecutive Subsequence (Unsorted Array) 
// Problem: 
// Given an unsorted array of integers, find the length of the longest sequence of consecutive 
// numbers. 
// Example 1: 
// Input: [100, 4, 200, 1, 3, 2] 
// Output: 4 
// Explanation: The longest consecutive sequence is [1, 2, 3, 4]. 
// Example 2: 
// Input: [0, 3, 7, 2, 5, 8, 4, 6, 1] 
// Output: 9



// function longestConsecutive(nums) {
//     const numSet = new Set(nums);
//     let maxLen = 0;

//     for (let num of numSet) {
//         if (!numSet.has(num - 1)) {
//             let currentNum = num;
//             let currentLen = 1;

//             while (numSet.has(currentNum + 1)) {
//                 currentNum += 1;
//                 currentLen += 1;
//             }
//             maxLen = Math.max(maxLen, currentLen);
//         }
//     }
//     return maxLen;
// }

// console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));
// console.log(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 1]));









// 3. Longest Substring Without Repeating Characters 
// Problem: 
// Given a string s, find the length of the longest substring without repeating characters. 
// Example 1: 
// Input: "abcabcbb"   
// Output: 3   
// Explanation: The answer is "abc", with length 3. 
// Example 2: 
// Input: "bbbbb"   
// Output: 1   
// Explanation: The answer is "b". 
// Example 3: 
// Input: "pwwkew"   
// Output: 3   
// Explanation: The answer is "wke", with length 3.


str1 = "abcabcbb";
str2 = "bbbbb";
str3 = "pwwkew";

function lengthOfLongestSubstring(s) {
    let charSet = new Set();
    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {
        while (charSet.has(s[right])) {
            charSet.delete(s[left]);
            left++;
        }
        charSet.add(s[right]);
        maxLength = Math.max(maxLength, right - left + 1);
    }
    return maxLength;
}

console.log(lengthOfLongestSubstring(str1));
console.log(lengthOfLongestSubstring(str2));
console.log(lengthOfLongestSubstring(str3));

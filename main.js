// 1-masala

// function longestPalindromicSubstring(str) {
//   let longest = "";
//   for (let i = 0; i < str.length; i++) {
//     for (let m = 0; m < str.length; m++) {
//       let substr = str.slice(i, m + 1);
//       let reversed = substr.split("").reverse().join("");
//       if (substr === reversed && substr.length > longest.length) {
//         longest = substr;
//       }
//     }
//   }
//   return longest;
// }
// console.log(longestPalindromicSubstring("babadasa"));



// 2-masala

// function rotateArray (arr) {
//     let result = []
// for (let i = 2; i < arr.length; i++) {
// result.push(arr[i])
// }
// result.push(arr[0])
// result.push(arr[1])
// return result
// }
// console.log(rotateArray([1, 2, 3, 4, 5, 6]));



// 3-masala

// function twoSum(a, b) {
//   let result = [];
//   for (let i = 0; i < a.length; i++) {
//     for (let m = 0; m < a.length; m++) {
//       if (a[i] + a[m] == b && a[i] != a[m]) {
//         result.push([i, m]);
//       }
//     }
//   }
//   return result;
// }
// console.log(twoSum([1, 2, 3, 4, 5, 6, 7, 8, 9], 8));



// 4-masala

// function num (a, b) {
//     let sum = 0
// for (let i = 0; i < a.length; i++) {
//  sum += a[i]
// }
// return sum == b
// }
// console.log(num([1, 2, 2, 4], 12));



// 5-masala

// function num(arr1, arr2) {
//   let result = [];
//   for (let i = 0; i < arr1.length; i++) {
//     for (let m = 0; m < arr2.length; m++) {
//       if (arr1[i] == arr2[m]) {
//         arr1.splice(i, 1);
//         arr2.splice(m, 1);
//       }
//     }
//   }
//   let res = [...arr1, ...arr2];
//   let res2 = [];
//   for (let j = 0; j < res.length; j++) {
//     if (!res2.includes(res[j])) {
//       res2.push(res[j]);
//     }
//   }
//   return res2;
// }
// console.log(num([1, 2, 7, 9, 4, 6], [1, 3, 5, 6, 2, 3]));



// 6-masala

// function frequentElement(arr) {
//   arr.sort((a, b) => a - b);
//   let count = 1;
//   let maxCount = 1;
//   let mostFrequent = arr[0];
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] === arr[i - 1]) {
//       count++;
//     } else {
//       count = 1;
//     }
//     if (count > maxCount) {
//       maxCount = count;
//       mostFrequent = arr[i];
//     }
//   }
//   return mostFrequent;
// }
// console.log(frequentElement([6, 1, 3, 1, 1, 4, 4, 5, 3, 6, 9, 8]));



// 7-masala

// function incrementDigits(str) {
//   let result = "";
//   let num = 0;
//   for (let i = 0; i < str.length; i++) {
//     if (str[i] < Infinity) {
//       let num = +str[i] + 1;
//       result += num;
//     } else {
//       result += str[i];
//     }
//   }
//   return result;
// }
// console.log(incrementDigits("abc123"));



// 8-masala

// function longestIncreasingSubarray(arr) {
//   let count = 1;
//   let maxCount = 1;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] < arr[i + 1]) {
//       count++;
//     } else {
//       count = 1;
//     }
//     if (count > maxCount) {
//       maxCount = count;
//     }
//   }
//   return maxCount;
// }
// console.log(longestIncreasingSubarray([1, 3, 5, 5, 44, 55, 56, 72, 3, 43, 1]));



// 9-masala

// function counAccurances(arr) {
//   let obj = {};
//   let count = 1;
//   arr.sort((a, b) => a - b);
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === arr[i + 1]) {
//       count++;
//     } else {
//       obj[arr[i]] = count;
//       count = 1;
//     }
//   }
//   return obj;
// }
// console.log(counAccurances([1, 2, 1, 3, 4, 5, 1, 6]));



// 10-masala

// function matrixSum(arr) {
//   let sum = 0;
//   while (arr.length > 0) {
//     let arr2 = arr.pop();
//     if (Array.isArray(arr2)) {
//       arr.push(...arr2);
//     } else {
//       sum += arr2;
//     }
//   }
//   return sum;
// }
// console.log(matrixSum([1, 1, [10, 10], 1, [10, [[100, 100, [1000]]]]]));



// 1-masala (leetcode)
// https://leetcode.com/problems/merge-sorted-array/

// function merge(nums1, m, nums2, n) {
//   let i = m - 1;
//   let j = n - 1;
//   let k = m + n - 1;
//   while (i >= 0 && j >= 0) {
//     if (nums1[i] > nums2[j]) {
//       nums1[k] = nums1[i];
//       i--;
//     } else {
//       nums1[k] = nums2[j];
//       j--;
//     }
//     k--;
//   }
//   while (j >= 0) {
//     nums1[k] = nums2[j];
//     j--;
//     k--;
//   }
//   return nums1;
// }
// console.log(merge([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3));



// 2-masala (leetcode)
// https://leetcode.com/problems/intersection-of-two-arrays/

// function intersection(nums1, nums2) {
//   let result = [];
//   for (let i = 0; i < nums1.length; i++) {
//     for (let j = 0; j < nums2.length; j++) {
//       if (nums1[i] === nums2[j]) {
//         if (!result.includes(nums1[i])) {
//           result.push(nums1[i]);
//         }
//         break;
//       }
//     }
//   }
//   return result;
// }
// console.log(intersection([1, 2, 2, 1, 3, 5], [2, 5, 2]));



// 3-masala (leetcode)
// https://leetcode.com/problems/intersection-of-two-arrays-ii/

// function intersect(nums1, nums2) {
//   let count = {};
//   let result = [];
//   for (let i = 0; i < nums1.length; i++) {
//     let num = nums1[i];
//     count[num] = (count[num] || 0) + 1;
//   }
//   for (let j = 0; j < nums2.length; j++) {
//     let num = nums2[j];
//     if (count[num] > 0) {
//       result.push(num);
//       count[num]--;
//     }
//   }
//   return result;
// }
// console.log(intersect([1, 22332, 12, 21], [2, 1, 12]));



// 4-masala (leetcode)
// https://leetcode.com/problems/third-maximum-number/

// function thirdMax(nums) {
//     let res1 = [];
//     for (let i = 0; i < nums.length; i++) {
//         if (!res1.includes(nums[i])) {
//             res1.push(nums[i]);
//         }
//     }
//     if (res1.length < 3) {
//         return Math.max(...res1);
//     }
//     res1.sort((a, b) => b - a);
//     return res1[2];
// }
// console.log(thirdMax([3, 3, 2]));



// 5-masala (leetcode)
// https://leetcode.com/problems/assign-cookies/

// function findContentChildren(g, s) {
//   g.sort((a, b) => a - b);
//   s.sort((a, b) => a - b);
//   let i = 0;
//   let j = 0;
//   while (i < g.length && j < s.length) {
//     if (s[j] >= g[i]) {
//       i++;
//       j++;
//     } else {
//       j++;
//     }
//   }
//   return i;
// }
// console.log(findContentChildren([1, 2, 3], [1, 1]));

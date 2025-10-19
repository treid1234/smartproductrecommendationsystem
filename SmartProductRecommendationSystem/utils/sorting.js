// ===========================================================
// Merge Sort Utility
// Used for sorting products by price, popularity, or quantity
// ===========================================================

// Time Complexity:  O(n log n)
// Space Complexity: O(n)
// Stable Sort (preserves relative order of equal elements)

/**
 * Sorts an array of objects by a given key using Merge Sort.
 * @param {Array<Object>} arr - Array of product objects.
 * @param {string} key - Property to sort by (e.g., "price" or "popularity").
 * @returns {Array<Object>} Sorted array.
 */
export function mergeSort(arr, key) {
    // Base case: single element arrays are sorted
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid), key);
    const right = mergeSort(arr.slice(mid), key);

    return merge(left, right, key);
}

/**
 * Merges two sorted arrays into one sorted array.
 * @param {Array<Object>} left - Left half of array.
 * @param {Array<Object>} right - Right half of array.
 * @param {string} key - Key to compare by.
 * @returns {Array<Object>} Merged sorted array.
 */
function merge(left, right, key) {
    const result = [];

    // Compare smallest elements of each sub-array and push in sorted order
    while (left.length && right.length) {
        if (left[0][key] < right[0][key]) {
            result.push(left.shift());
        } else {
            result.push(right.shift());
        }
    }

    // Concat remaining items (if one sub-array empties first)
    return result.concat(left, right);
}

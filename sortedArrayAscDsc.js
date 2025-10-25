function checkSortedOrder(arr) {
    let isAsc = true;
    let isDesc = true;

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > arr[i + 1]) isAsc = false;
        if (arr[i] < arr[i + 1]) isDesc = false;
    }

    if (isAsc) return "Sorted in Ascending Order";
    if (isDesc) return "Sorted in Descending Order";
    return "Not Sorted";
}

// Example
console.log(checkSortedOrder([1, 2, 3]));      // Sorted in Ascending Order
console.log(checkSortedOrder([9, 5, 1]));      // Sorted in Descending Order
console.log(checkSortedOrder([1, 3, 2]));      // Not Sorted

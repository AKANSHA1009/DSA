function palindrome(arr){
    let left=0;
    let right= arr.length-1;

    while(left<right){
        if(arr[left] !== arr[right]){
            return false;
        } left++;
        right--;
    }return true;
}

let inputArray=[1,2,3,3,2];

let result= palindrome(inputArray);

console.log(result);
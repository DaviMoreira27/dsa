function balancedSums(arr: number[]): string {
    let leftSum = arr.reduce((a, b) => a + b, 0);
    let rightSum = 0;

    // Write your code here
    for (let i = 0; i < arr.length; i++) {
        leftSum -= arr[i];

        if (i > 0) {
            rightSum += arr[i - 1];
        }

        if (leftSum === rightSum) {
            return 'YES';
        }
    }

    return 'NO';
}

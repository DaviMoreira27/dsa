function balancedSums(arr: number[]): string {
    // Write your code here
    for (let i = 0; i < arr.length; i++) {
        const leftSum = arr.slice(0, i).reduce((a, b) => a + b, 0);
        const rightSum = arr.slice(i + 1).reduce((a, b) => a + b, 0);

        if (leftSum === rightSum) {
            return 'YES';
        }
    }

    return 'NO';
}

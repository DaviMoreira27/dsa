'use strict';

import { WriteStream, createWriteStream } from "fs";
process.stdin.resume();
process.stdin.setEncoding('utf-8');

let inputString: string = '';
let inputLines: string[] = [];
let currentLine: number = 0;

process.stdin.on('data', function(inputStdin: string): void {
    inputString += inputStdin;
});

process.stdin.on('end', function(): void {
    inputLines = inputString.split('\n');
    inputString = '';

    main();
});

function readLine(): string {
    return inputLines[currentLine++];
}

/*
 * Complete the 'maxSubarray' function below.
 *
 * The function is expected to return an INTEGER_ARRAY.
 * The function accepts INTEGER_ARRAY arr as parameter.
 */

function maxSubarray(arr: number[]): number[] {
    // max subarray (Kadane's)
    let currentSum = arr[0];
    let bestSubarray = arr[0];

    for (let i = 1; i < arr.length; i++) {
        // oq e melhor, o elemento atual, ou a soma com o elemento atual
        currentSum = Math.max(arr[i], currentSum + arr[i]);
        // oq e melhor, o subarray atual ou o novo subarray
        bestSubarray = Math.max(bestSubarray, currentSum);
    }

    // max subsequence: soma dos positivos, ou maior elemento se todos negativos
    const positives = arr.filter(x => x > 0);
    const bestSubsequence = positives.length > 0
        ? positives.reduce((a, b) => a + b, 0)
        : Math.max(...arr);

    return [bestSubarray, bestSubsequence];
}

function main() {
    const ws: WriteStream = createWriteStream(process.env['OUTPUT_PATH']);

    const t: number = parseInt(readLine().trim(), 10);

    for (let tItr: number = 0; tItr < t; tItr++) {
        const n: number = parseInt(readLine().trim(), 10);

        const arr: number[] = readLine().replace(/\s+$/g, '').split(' ').map(arrTemp => parseInt(arrTemp, 10));

        const result: number[] = maxSubarray(arr);

        ws.write(result.join(' ') + '\n');
    }

    ws.end();
}

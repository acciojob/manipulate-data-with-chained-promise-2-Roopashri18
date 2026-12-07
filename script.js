//your JS code here. If required.
const arr = [1, 2, 3, 4];

const output = document.getElementById("output");

Promise.resolve(arr)

    // First transformation: Filter even numbers
    .then((numbers) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const evenNumbers = numbers.filter(num => num % 2 === 0);

                output.textContent = evenNumbers.join(",");

                resolve(evenNumbers);
            }, 1000);
        });
    })

    // Second transformation: Multiply by 2
    .then((numbers) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const result = numbers.map(num => num * 2);

                output.textContent = result.join(",");

                resolve(result);
            }, 2000);
        });
    })

    .catch((error) => {
        console.log(error);
    });
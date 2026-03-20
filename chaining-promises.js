const firstPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('First Promise resolved');
    }, 2000);
});

const secondPromise = firstPromise.then((message) => {
    console.log({message});
    return 'Second Promise resolved';
});

secondPromise.then((message) => {
    console.log({message});
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('third promise resolved');
        }, 1000);
    });
});
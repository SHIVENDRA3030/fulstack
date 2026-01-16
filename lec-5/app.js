console.log('Start');

setTimeout(() => {
    console.log('Timeout 1');
    Promise.resolve().then(() => {
        console.log('Promise inside Timeout');
    });
}, 0);

Promise.resolve().then(() => {
    console.log("promise inside promise");
    setTimeout(() => {
        console.log("settimeout inside promise");
    }, 0);
});

console.log('End');

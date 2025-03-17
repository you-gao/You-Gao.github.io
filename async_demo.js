function test() {
    // just a test url
    const data = fetch('https://api.github.com/users/You-Gao/repos')
    return data 
}

async function test2() {
    const data = fetch('https://api.github.com/users/You-Gao/repos')
    return data;
}

console.log(test());
console.log(test2());

function test_array() {
    const data = [1, 2, 3, 4, 5];
    const add = fetch('https://api.github.com/users/You-Gao/repos');
    add.then((res) => {
        data.push(res);
    });
    return data;
}

async function test_array2() {
    const data = [1, 2, 3, 4, 5];
    const add = await fetch('https://api.github.com/users/You-Gao/repos');
    data.push(add);
    return data;
}

console.log(test_array());
console.log(test_array2());
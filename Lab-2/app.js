// let res =fetch("https://jsonplaceholder.typicode.com/posts");
// res.then((data)=>{
//     return data.json();
// }).then((data)=>{
//     console.log(data);
// })
// .catch((err)=>{
//     console.log(err);
// });


// Async/Await

async function fetchData() {
    try {
        let res = await fetch("https://jsonplaceholder.typicode.com/posts");
        let posts = await res.json();
        console.log(posts);
    }
    catch (err) {
        console.log(err);
    }
}
fecthPosts();    

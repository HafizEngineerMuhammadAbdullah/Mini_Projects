const h1 = document.querySelector("h1");
const h2 = document.querySelector("h2");
const btn = document.querySelector("button");


const URL = "https://jsonplaceholder.typicode.com/albums";

// Using async/await
// const getData = async () => {
//     try {
//         let response = await fetch(URL);
//         let data = await response.json();
//         h1.innerText = data[0].title;
//         h2.innerText = data[2].id;
//     } catch (err) {
//         console.log(`${err} has occurred`);
//     }
//     // console.log(data);
// }


// using promise
const getData = () => {
    //return promise
    fetch(URL).then((res) => {
        // convert the data into usable JS object & return promise which is handle by then statement
        res.json().then((data) => {
            console.log(data);
            h1.innerText = data[0].title;
            h2.innerText = data[2].id;
        });
    }).catch((err) => {
        console.log(`${err} has occurred`);
    });
}
// let isHide = false;
// btn.addEventListener("click", () => {
//     getData();
//     if (!isHide) {
//         btn.innerText = "Hide";
//         isHide = true;
//     } else {
//         btn.innerText = "Show";
//         isHide = false;
//     }
// });


let isVisible = false;

btn.addEventListener("click", () => {
    if (!isVisible) {
        getData();
        btn.innerText = "Hide";
        isVisible = true;
    } else {
        h1.innerText = "";
        h2.innerText = "";
        btn.innerText = "Show";
        isVisible = false;
    }
});
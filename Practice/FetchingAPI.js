let URL = "https://ffxivcollect.com/api/minions?name_en_start=wind-up";

// const getData = async () => {
//     console.log("Fetching Data...");
//     let response = await fetch(URL);// returns first promise
//     console.log(response);// JSON format 
//     // Response is a stream of data, we need to convert it into usable data by using .json() method which also returns a promise
//     let data = await response.json();//returns second promise
//     console.log(data[0]);//usable data
// }

// Using Promise chaining
function getData() {
    fetch(URL)
        .then(response => {
            console.log(response);
            return response.json();
        })
        .then(data => {
            console.log(data[0]);
        })
        .catch(error => {
            console.error("Error fetching data:", error);
        });
}
getData();
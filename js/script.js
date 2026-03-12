// NOTE: You may use the sample user in the data/user.json file to test your code before your hit the API. 
// Write your code below.

// $(document).ready(function(){
//     const person = () => {
//         fetch("https://randomuser.me/api/")
//         .then(response => response.json())
//         .then((joke) => {
//             console.log(joke.gender);
//         })
//         .catch(error => {
//             console.error("Something broke cause of this error: ", error);
//         })
//     }
// })

function getData(endpoint, cb){
    const xhr = new XMLHttpRequest();

    xhr.open("GET", endpoint);

    xhr.onreadystatechange = function(){
        if (this.readyState === 4 & this.status === 200){
            // console.log(JSON.parse(this.responseText));
            cb(JSON.parse(this.responseText)); // callback function
        }
    }

    setTimeout (() => {
        xhr.send();        
    }, Math.floor(Math.random() * 3000) + 1000);
}

getData("./data/user.json", (data) => {
    console.log(data);
});

$("#next-btn").click(()=>{
    getData("./data/user.json", (data) => {
        console.log(data);
        document.getElementsByClassName("name")[0].textContent = data.results.name.first + " " + data.results.name.first;
    });
})
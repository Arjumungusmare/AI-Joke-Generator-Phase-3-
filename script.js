let button = document.getElementById("btn");
let para = document.getElementById("para");

button.addEventListener("click", function() {
    para.innerText = "Loading joke... ⏳";

    fetch("http://official-joke-api.appspot.com/random_joke")
    .then(object => object.json())
    .then(resolve => {
        para.innerHTML = resolve.setup + "<br>" + resolve.punchline;
    })
    .catch(error => {
        para.innerText = "Something went wrong";
        console.log(error);
    });
});

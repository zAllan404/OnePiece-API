fetch("https://www.onepieceapi.com/api/characters")
.then((res) => res.json())
.then((data) => {
    for(let characters of data){
        console.log(characters.name);
    }
}
)
.catch((error) => {
    console.log(error);
})
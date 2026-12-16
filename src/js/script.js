// APIS
Promise.all([
    fetch("https://www.onepieceapi.com/api/characters"),
    fetch("https://www.onepieceapi.com/api/devil-fruits"),
    fetch("https://www.onepieceapi.com/api/islands")
])

.then((responses) => {
    return Promise.all(
        responses.map((res) => res.json())
    );
})

.then((data) => {

    const characters = data[0]; //API of One Piece's characters
    const devilFruits = data[1]; //API of One Piece's devil fruits
    const islands = data[2]; //API of One Piece's islands

    // Characters
    for (const character of characters) {
        console.log(character);
    }

    // Devil Fruits
    for (const fruit of devilFruits) {
        console.log(fruit);
    }

    // Islands
    for (const island of islands) {
        console.log(island);
    }

})

.catch((error) => {
    console.log("API error:", error);
});

// Theme Button
async function fetchData() {
  try {
    const pokemonName = document.getElementById("searchbar").value.toLowerCase();
    const theData = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
    

    if (!theData.ok) {
      throw new Error("Could not fetch response");
    }

    else{
        const jsonData = await theData.json(); // 📦➡️📄 unpack the data

        const pokemonImage = jsonData.sprites.front_default; // unpacked the unpacked data, sprite tu gambar
        const imageElement = document.getElementById("pokemonImage");

        const pokemonHeight = jsonData.height;
        const heightElement = document.getElementById("pokemonHeight")

        const pokemonWeight = jsonData.weight;
        const weightElement = document.getElementById("pokemonWeight")


        heightElement.textContent = `Height : ${pokemonHeight}`
        weightElement.textContent = `Weight : ${pokemonWeight}`

        imageElement.src = pokemonImage;
        imageElement.style.display = "block";


   
    }

    
  } catch (error) {
    console.error(error);
  }
}

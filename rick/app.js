async function listarPersonagens() {
    let personagens = await fetch('https://rickandmortyapi.com/api/character')
    let perosnagensJson = await personagens.json()
    

    perosnagensJson.results.map((personagem) => {
        let tr = document.createElement('tr')
        tr.innerHTML += `
        <td>${personagem.name}</td>
        <td>${personagem.gender}</td>
        <td>${personagem.species}</td>
        <td><img src="${personagem.image}"></td>
        `
        let tbody = document.querySelector('tbody')
        tbody.appendChild(tr)
    })
    
}

listarPersonagens()

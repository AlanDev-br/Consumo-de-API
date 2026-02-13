//url: https://sujeitoprogramador.com/rn-api/?api=posts

let listElement = document.querySelector("#app")

let posts = []

function nutriApp(){
    //PROMISE
    fetch("https://sujeitoprogramador.com/rn-api/?api=posts") // Requisição de uma API
    .then((r) => r.json ()) // converte a resposta em dados JSON, ele vem como string
    .then((json) => {
        posts = json // Array vazia recebe json

        posts.map((item) => {
            let liElement = document.createElement("li")
            let titleElement = document.createElement("strong")
            let imgElement = document.createElement("img")
            let descriptionElement = document.createElement("p")
        
            let titleText = document.createTextNode(item.titulo) // aqui que é citado o nome de cada item no json
            titleElement.appendChild(titleText) // pega a formatação que foi definida anteriormente
            liElement.append(titleElement)

            imgElement.src = item.capa
            liElement.appendChild(imgElement)

            let descriptionText = document.createTextNode(item.subtitulo)
            descriptionElement.appendChild(descriptionText)
            liElement.appendChild(descriptionElement)

            listElement.appendChild(liElement)
        })
    })
    .catch(() => {
        console.log("Deu algum erro")
    })
}

nutriApp()
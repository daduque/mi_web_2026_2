        // let saludo = "Hola mundo desde un script"
        // console.log(saludo)

        // let nombre = "Daniel"
        // nombre = "Daniel 2"

        // console.log(nombre)
        
        // function saludar(nombre){
        //     nombre = "Daniel 3"
        //     console.log("Hola " + nombre)
        // }
        // saludar()

        // const saludar2 = (nombre) => {
        //     console.log("Hola " + nombre)

        // }
        // saludar2(nombre)
 

document.addEventListener("DOMContentLoaded", () => {

    
    let saludo = "Hola mundo desde un script"
    console.log(saludo)



    const noticias = [
        {
            "titulo": "Noticia",
            "descripcion": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
            "imagen": "../img/gtaback.jpg",
            "imagen2": "./assets/img/gtaback.jpg",
            "enlace": "https://www.google.com",
            "posicion": 1,
            "oculta": false
        },
        {
            "titulo": "Noticia",
            "descripcion": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
            "imagen": "../img/gtaback.jpg",
            "imagen2": "./assets/img/gtaback.jpg",
            "enlace": "https://www.google.com",
            "posicion": 2,
            "oculta": false
        },
        {
            "titulo": "Noticia",
            "descripcion": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
            "imagen": "../img/gtaback.jpg",
            "imagen2": "./assets/img/gtaback.jpg",
            "enlace": "https://www.google.com",
            "posicion": 3,
            "oculta": false
        }
    ]

    const draw_news = (id, news_list) => {
        
        const draw_div = document.querySelector(`#${id}`);

        news_list.forEach( noticia => {
            console.log(noticia)
            if(noticia.oculta) return;
            draw_div.innerHTML += `
                <article class="noticia-blog">
                        <h3>${ noticia.titulo } ${ noticia.posicion }</h3>
                        <img src="${ noticia.imagen2 }" alt="Imagen de ejemplo">
                        <p>${ noticia.descripcion }</p>
                        <a href="${ noticia.enlace }" target="_blank" rel="noopener noreferrer">Leer entrada completa</a>
                </article>
            `
        });
    }
    draw_news('bloque_saludo', noticias)
}
);
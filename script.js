
function cargarPosts() {
    let contenedor = document.getElementById("zona-posts");
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
        .then(resp => resp.json())
        .then(data => {
            data.forEach(p => {
                let caja = document.createElement("div");
                caja.className = "caja";
                caja.innerHTML = "<strong>Título:</strong> " + p.title + "<br>" +
                                 "<strong>ID:</strong> " + p.id;
                contenedor.appendChild(caja);
            });
        });
}
function cargarComentarios() {
    let contenedor = document.getElementById("zona-comentarios");
    fetch("https://jsonplaceholder.typicode.com/posts/1/comments")
        .then(resp => resp.json())
        .then(data => {
            data.forEach(c => {
                let caja = document.createElement("div");
                caja.className = "caja";
                caja.innerHTML = "<strong>Nombre:</strong> " + c.name + "<br>" +
                                 "<strong>Email:</strong> " + c.email + "<br>" +
                                 c.body;
                contenedor.appendChild(caja);
            });
        });
}
function cargarFotos() {
    let contenedor = document.getElementById("zona-fotos");
    fetch("https://jsonplaceholder.typicode.com/albums/1/photos")
        .then(resp => resp.json())
        .then(data => {
            data.slice(0, 6).forEach(f => {
                let caja = document.createElement("div");
                caja.className = "caja";
                caja.innerHTML = "<img src='" + f.thumbnailUrl + "'><br>" +
                                 "<strong>" + f.title + "</strong>";
                contenedor.appendChild(caja);
            });
        });
}
cargarPosts();
cargarComentarios();
cargarFotos();

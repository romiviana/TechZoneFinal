const contenedor = document.getElementById("api-container");

fetch("https://www.cheapshark.com/api/1.0/deals?pageSize=6")
  .then((respuesta) => respuesta.json())
  .then((datos) => {

    contenedor.innerHTML = "";

    datos.forEach((juego) => {

      const card = document.createElement("article");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${juego.thumb}" alt="${juego.title}" style="width:100%; border-radius:10px; margin-bottom:15px;">

        <h3>${juego.title}</h3>

        <p><strong>Precio:</strong> $${juego.salePrice}</p>

        <p><strong>Descuento:</strong> ${Math.round(juego.savings)}%</p>
      `;

      contenedor.appendChild(card);

    });

  })
  .catch(() => {

    contenedor.innerHTML = `
      <p>No se pudieron cargar las ofertas en este momento.</p>
    `;

  });
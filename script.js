const contenedor = document.getElementById("productos");

function crearSelect(marca, producto){

    const select=document.createElement("select");

    select.dataset.marca=marca;
    select.dataset.producto=producto;

    for(let i=0;i<=40;i++){

        const op=document.createElement("option");

        op.value=i;
        op.textContent=i;

        select.appendChild(op);

    }

    select.addEventListener("change",()=>{

        if(select.value!="0"){

            select.classList.add("activo");

        }else{

            select.classList.remove("activo");

        }

    });

    return select;

}

function crearMarca(nombre,lista){

    const card=document.createElement("div");

    card.className="marca";

    const titulo=document.createElement("div");

    titulo.className="tituloMarca";

    titulo.innerHTML=`<span>${nombre}</span><span>▼</span>`;

    const cuerpo=document.createElement("div");

    cuerpo.className="listaProdutos";

    cuerpo.style.display="none";

    lista.forEach(prod=>{

        const fila=document.createElement("div");

        fila.className="fila";

        const texto=document.createElement("span");

        texto.textContent=prod;

        fila.appendChild(texto);

        fila.appendChild(crearSelect(nombre,prod));

        cuerpo.appendChild(fila);

    });

    titulo.onclick=()=>{

        document.querySelectorAll(".listaProdutos").forEach(l=>{

            if(l!==cuerpo){

                l.style.display="none";

            }

        });

        cuerpo.style.display=

        cuerpo.style.display==="none"

        ?"block"

        :"none";

    };

    card.appendChild(titulo);

    card.appendChild(cuerpo);

    contenedor.appendChild(card);

}

for(const marca in PRODUCTOS){
        crearMarca(marca,PRODUCTOS[marca]);

}
const lista=document.getElementById("listaComercios");

COMERCIOS.forEach(nombre=>{

    const option=document.createElement("option");

    option.value=nombre;

    lista.appendChild(option);

});

document.getElementById("generar").addEventListener("click", () => {

    const cliente = document.getElementById("cliente").value.trim();
    const obs = document.getElementById("obs").value.trim();

    const fecha = new Date().toLocaleDateString("es-AR");

    let mensaje = "";

    mensaje += (cliente || "SIN NOMBRE") + "\n";
    mensaje += fecha + "\n\n";

    document.querySelectorAll(".marca").forEach(marca => {

        const nombreMarca = marca.querySelector(".tituloMarca span").textContent;

        let productosMarca = "";

        marca.querySelectorAll("select").forEach(select => {

            if (select.value !== "0") {

                productosMarca +=
                    select.dataset.producto +
                    " x" +
                    select.value +
                    "\n";

            }

        });

        if (productosMarca !== "") {

            mensaje += nombreMarca + "\n";
            mensaje += productosMarca + "\n";

        }

    });

    if (obs !== "") {

        mensaje += "OBSERVACIONES\n";
        mensaje += obs;

    }

    navigator.clipboard.writeText(mensaje);

    alert("✅ Pedido copiado.\nSolo pegalo en WhatsApp.");

});
document.getElementById("reset").addEventListener("click", () => {

    document.getElementById("cliente").value = "";
    document.getElementById("obs").value = "";

    document.querySelectorAll("select").forEach(select => {
        select.value = "0";
        select.classList.remove("activo");
    });

    document.querySelectorAll(".listaProdutos").forEach(lista=>{
        lista.style.display="none";
    });

    document.getElementById("cliente").focus();

});
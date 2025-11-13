
async function Display() {

    const res = await fetch("http://localhost:3002/display")
    const products = await res.json();

    str = "";

    products.map((product) => {

        str += `<div class="card">
            <h3>${product.product}</h3>
            <h4>Category :${product.category}</h4>
            <p>Price : ${product.price}</p>
            <button onclick="handleDelete('${product._id}')">Delete</button>
            <a href="edit.html?id=${product._id}&product=${product.product}&category=${product.category}&price=${product.price}">
            <button>Edit</button></a>
          </div>`
    })

    document.getElementById("cards").innerHTML = str;
}

Display()





async function handleDelete(id) {
    const res = await fetch("http://localhost:3002/delete",
        {
            method: "delete", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: id })
        });

    Display();

}
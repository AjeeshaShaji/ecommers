
const params = new URLSearchParams(window.location.search);

const id = params.get('id');
const product = params.get('product');
const category = params.get('category');
const price = params.get('price');



document.getElementById('product').value = product;
document.getElementById('category').value = category;
document.getElementById('price').value = price;



document.getElementById('editproduct').addEventListener("submit", async (e) => {
    e.preventDefault()

    const newproduct = document.getElementById('product').value;
    const newcategory = document.getElementById('category').value;
    const newprice = document.getElementById('price').value;



    const res = await fetch("http://localhost:3002/edits",
        {
            method: "put", headers: { "content-type": "application/json" },
            body: JSON.stringify({ id: id, product: newproduct, category: newcategory, price: newprice })
        });

    res.status == 303 ? window.location.href = "/homesell.html" : window.location.href = "/homesell.html";

})
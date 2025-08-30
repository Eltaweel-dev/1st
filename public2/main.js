let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let disscount = document.getElementById('disscount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');
let tbody = document.getElementById("tbody");
let btn = document.getElementById("deleteAll")


function getTotal() {
    if (price.value != "") {
        let result = (+price.value + +taxes.value + +ads.value) - +disscount.value;
        total.innerHTML = result
        total.style.background = "#040";
    }
    else {
        total.innerHTML = "0";
        total.style.background = "#a00d02";
    }
}


if (localStorage.product != null) {
    datapro = JSON.parse(localStorage.product)
}
else {
    datapro = [];
}

submit.onclick = function () {
    let newpro = {
        title: title.value,
        price: price.value,
        taxes: taxes.value,
        disscount: disscount.value,
        ads: ads.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value,
    }

    if (newpro.count > 1) {
        for (let i = 0; i < count.value; i++) {
            datapro.push(newpro);
        }
    }
    else {
        datapro.push(newpro);
    }
    localStorage.setItem('product', JSON.stringify(datapro));
    console.log(datapro);
    cleardata();
    showData();


}

function cleardata() {
    title.value = "";
    price.value = "";
    taxes.value = "";
    disscount.value = "";
    count.value = "";
    category.value = "";
    ads.value = "";
    total.innerHTML = "0"
    total.style.background = "#a00d02";
}


function showData() {
    let table = "";
    for (let i = 0; i < datapro.length; i++) {

        table +=
            `<tr>
    <td>${i}</td>
    <td>${datapro[i].title}</td>
    <td>${datapro[i].price}</td>
    <td>${datapro[i].taxes}</td>
    <td>${datapro[i].disscount}</td>
    <td>${datapro[i].ads}</td>
    <td>${datapro[i].total}</td>
    <td>${datapro[i].category}</td>
    <th><button onclick = "removedata(${i})" id="delete">delete</button></th>
</tr>`;

    }

    tbody.innerHTML = table;
    if (datapro.length > 0) {
        btn.innerHTML = `
        <th><button onclick = "deleteAll()">delete All ${datapro.length}</button></th>
        `
    }
    else {
        btn.innerHTML = "";
    }


}
showData();

function removedata(i) {
    datapro.splice(i, 1);
    localStorage.product = JSON.stringify(datapro);
    showData();
}

function deleteAll() {
    localStorage.clear();
    datapro.splice(0);
    showData();
}
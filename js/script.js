const products = document.querySelectorAll('#product .product-info');
const productForm = document.querySelector('#product');
const displayProductData = document.querySelector('#display-product tbody');

const editProducts = document.querySelectorAll('#edit-product .product-info');
const editProductForm = document.querySelector('#edit-product');

let data = {};
let list = JSON.parse(localStorage.getItem('list')) || [];
let editList = JSON.parse(localStorage.getItem('editList')) || {};

let name = document.getElementById('p-name');
let price = document.getElementById('price');
let qty = document.getElementById('qty');
let p_img = document.getElementById('p-image');
let categorys = document.getElementById('category');
let error = document.querySelectorAll(".error");

function formValidation() {

    if (name.value === "") {
        name.classList.add('is-invalid');
        error[0].textContent = "Please enter product name.";
        return;
    } else {
        name.classList.remove('is-invalid');
        error[0].textContent = "";
    }
    if (price.value === "" || price.value <= 0) {
        price.classList.add('is-invalid');
        error[1].textContent = "Please enter valid product price.";
        return;
    } else {
        price.classList.remove('is-invalid');
        error[1].textContent = "";
    }
    if (qty.value === "" || qty.value <= 0) {
        qty.classList.add('is-invalid');
        error[2].textContent = "Please enter valid product quantity.";
        return;
    } else {
        qty.classList.remove('is-invalid');
        error[2].textContent = "";
    }
    if (p_img.value === "") {
        p_img.classList.add('is-invalid');
        error[3].textContent = "Please enter product image URL.";
        return;
    } else {
        p_img.classList.remove('is-invalid');
        error[3].textContent = "";
    }

    if (categorys.value === "") {
        qty.classList.add('is-invalid');
        error[4].textContent = "Please enter product category.";
        return;
    } else {
        categorys.classList.remove('is-invalid');
        error[4].textContent = "";
    }

    return true;

}


products?.forEach((product) => {
    product.addEventListener('input', function (e) {
        let { name, value } = e.target;

        data = { ...data, [name]: value };
        console.log(data);
    })
});

productForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    let newData = {
        id: Date.now(),
        ...data
    }

    if (!formValidation()) return;

    list.push(newData);
    localStorage.setItem('list', JSON.stringify(list));
    productForm.reset();
});

const handleDsiplayProduct = (data) => {
    displayProductData.innerHTML = '';

    data.forEach((value, index) => {
        let row = document.createElement('tr');

        row.innerHTML = `
            <td style="vertical-align: middle; font-size: 18px;">${index + 1}</td>
            <td><img src="${value.image}" width="120px" alt="${value.text}"></td>
            <td style="vertical-align: middle; font-size: 18px;">${value.text}</td>
            <td style="vertical-align: middle; font-size: 18px;">${value.category}</td>
            <td style="vertical-align: middle; font-size: 18px;">${value.price}</td>
            <td style="vertical-align: middle; font-size: 18px;">${value.qty}</td>
            <td style="vertical-align: middle;">
                <button class="btn btn-danger mx-2" onclick="handleDelete(${value.id})" type="button">Delete</button>
                <button class="btn btn-warning" onclick="handleEdit(${value.id})" type="button">Edit</button>
            </td>
        `
        displayProductData.appendChild(row);
    })
}

if (displayProductData) {
    handleDsiplayProduct(list);
}

const handleDelete = (id) => {
    list = list.filter(item => item.id != id);
    localStorage.setItem('list', JSON.stringify(list));
    handleDsiplayProduct(list);
}

const handleEdit = (id) => {
    editList = list.find(item => item.id == id);
    localStorage.setItem('editList', JSON.stringify(editList));
    window.location.href = './edit-product.html';
}

const displayEditProduct = () => {
    editProducts.forEach((product) => {
        const { name } = product;
        product.value = editList[name];
    })
}
displayEditProduct()

editProducts?.forEach((product) => {
    product.addEventListener('input', (e) => {
        const { name, value } = e.target;
        editList = { ...editList, [name]: value };
    })
})

editProductForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    let updateProductList = list.map((prod) => {
        if (prod.id == editList.id) {
            return editList;
        }
        return prod;
    });

    localStorage.setItem('list', JSON.stringify(updateProductList));
    editProductForm.reset();
    localStorage.removeItem('updateProductList');
    window.location.href = './view-product.html';
})

const search = document.querySelector('#search-item input[type="search"]');
const category = document.querySelector('#view-category');

if (search) {
    search?.addEventListener('input', (e) => {
        const { value } = e.target;

        let newList = list.filter(item => {
            if (item.text?.toLowerCase().includes(value.toLowerCase())) {
                return item;
            }
        })
        handleDsiplayProduct(newList);
    })
}

if (category) {
    category?.addEventListener('change', (e) => {
        const { value } = e.target;

        let newList = list.filter(item => {
            if (item.category.toLowerCase().includes(value.toLowerCase())) {
                return item;
            }
        })
        handleDsiplayProduct(newList);
    })
}

const ascending = document.querySelector('.ascending');
const descending = document.querySelector('.descending');
const atoz = document.querySelector('.a-z');
const ztoa = document.querySelector('.z-a');


if (ascending) {
    ascending.addEventListener('click', () => {
        const ascendingData = list.sort((a, b) => {
            return Number(a.price) - Number(b.price);
        })
        handleDsiplayProduct(ascendingData)
    })
}

if (descending) {
    descending.addEventListener('click', () => {
        const descendingData = list.sort((a, b) => {
            return Number(b.price) - Number(a.price);
        })
        handleDsiplayProduct(descendingData)
    })
}

if (atoz) {
    atoz.addEventListener('click', () => {
        const atozData = list.sort((a, b) => {
            return a.text.localeCompare(b.text);
        })
        handleDsiplayProduct(atozData)
    })
}

if (ztoa) {
    ztoa.addEventListener('click', () => {
        const ztoaData = list.sort((a, b) => {
            return b.text.localeCompare(a.text);
        })
        handleDsiplayProduct(ztoaData)
    })
}
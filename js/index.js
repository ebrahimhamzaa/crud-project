var productContainer = [];
var addBtn = document.getElementById("addBtn");
var editIndex = null;
var searchInput = document.getElementById("searchInput");




window.onload = function () {
  if (localStorage.getItem("products")) {
    productContainer = JSON.parse(localStorage.getItem("products"));
    displayProduct();
  }
};

function getData() {
  return {
    productName: document.getElementById("name").value.trim(),
    productPrice: document.getElementById("price").value.trim(),
    productQuantity: document.getElementById("quantity").value.trim(),
    productCategory: document.getElementById("category").value.trim(),
  };
}

function isValidProduct(product) {
  var nameRegExp = /^[\w\s\u0600-\u06FF]{3,}$/;
  var priceRegExp = /^\d+(\.\d{1,2})?$/;
  var quantityRegExp = /^\d+$/;
  var categoryRegExp = /^[\w\s\u0600-\u06FF]{3,}$/;

  if (!nameRegExp.test(product.productName)) {
    alert(
      "اسم المنتج يجب أن يحتوي على 3 حروف أو أكثر ويمكن أن يحتوي على أرقام ومسافات فقط."
    );
    return false;
  }

  if (!priceRegExp.test(product.productPrice) || product.productPrice <= 0) {
    alert("أدخل سعر صالح (رقم موجب ويمكن أن يكون عشري).");
    return false;
  }

  if (
    !quantityRegExp.test(product.productQuantity) ||
    product.productQuantity < 1
  ) {
    alert("أدخل كمية صحيحة (رقم موجب).");
    return false;
  }

  if (!categoryRegExp.test(product.productCategory)) {
    alert("أدخل تصنيف صحيح (3 حروف أو أكثر، حروف أو أرقام).");
    return false;
  }
  return true;
}

function handleSubmit(e) {
  e.preventDefault();
  var product = getData();
  if (!isValidProduct(product)) return;
  product.productPrice = parseFloat(product.productPrice);
  product.productQuantity = parseInt(product.productQuantity);
  if(editIndex == null){
     addProduct(product);
  }
  else{
    updateProduct(editIndex , product);

  }
  clearForm();
  displayProduct();
  saveLocalStorage();

}
function addProduct(product) {
  productContainer.push(product);
}
function displayProduct() {
  var cartona = ``;
  for (var i = 0; i < productContainer.length; i++) {
    cartona += `<tr>
        <td>${i}</td>
        <td>${productContainer[i].productName}</td>
        <td>${productContainer[i].productPrice}</td>
        <td>${productContainer[i].productQuantity}</td>
        <td>${productContainer[i].productCategory}</td>
        <td>
        <button onclick = "deleteProduct(${i})" class = "btn btn-danger me-2">حذف</button>
        <button onclick = "editProduct(${i})" class = "btn btn-warning">تعديل</button>
        </td>
        
        </tr>`;
  }
  document.getElementById("tBody").innerHTML = cartona;
}
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("quantity").value = "";
  document.getElementById("category").value = "";
}
function saveLocalStorage() {
  localStorage.setItem("products", JSON.stringify(productContainer));
}

function deleteProduct(deletedIndex) {
  productContainer.splice(deletedIndex, 1);
  displayProduct();
  saveLocalStorage();
}

function updateProduct(index , product) {
    productContainer[index] = product;
    editIndex = null;
    addBtn.innerHTML = "إضافه";
}


function editProduct(i) {
  document.getElementById("name").value = productContainer[i].productName;
  document.getElementById("price").value = productContainer[i].productPrice;
  document.getElementById("quantity").value = productContainer[i].productQuantity;
  document.getElementById("category").value = productContainer[i].productCategory;
  editIndex = i;
  addBtn.innerHTML = "تعديل";
}
function search() {
  var term = document.getElementById("searchInput").value;
  var cartona = ``;
  for(var i = 0 ; i <productContainer.length ; i++){
    if(productContainer[i].productName.toLowerCase().includes(term.toLowerCase())){
       cartona += `<tr>
        <td>${i}</td>
        <td>${productContainer[i].productName}</td>
        <td>${productContainer[i].productPrice}</td>
        <td>${productContainer[i].productQuantity}</td>
        <td>${productContainer[i].productCategory}</td>
        <td>
        <button onclick = "deleteProduct(${i})" class = "btn btn-danger me-2">حذف</button>
        <button onclick = "editProduct(${i})" class = "btn btn-warning">تعديل</button>
        </td>
        </tr>`;
    }
  }
  document.getElementById("tBody").innerHTML = cartona;
}
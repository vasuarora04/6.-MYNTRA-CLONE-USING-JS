let BagItems = JSON.parse(localStorage.getItem("BagItems")) || [];//is used to initialize the BagItems array and retain its contents even after a page refresh.This fetches the stored string value of "BagItems" from localStorage.If nothing was saved earlier, it returns null.
let itemcontainer = document.querySelector(".items_container");
let innerHML = " ";
function addToBag(itemId) {
  BagItems.push(itemId);
  localStorage.setItem("BagItems", JSON.stringify(BagItems));//Stores the updated array in localStorage localStorage only stores strings, not arrays or objects So we use JSON.stringify(BagItems) to convert it to a string
  displaybagitems();
}
function displaybagitems() {
  let bagitemcount = document.querySelector(".bagitemcount");
  bagitemcount.innerText = BagItems.length;
}
displaybagitems()
items.forEach((item) => {
  innerHML += `<a class="item" href="#">
    <div class="item_container">
      <div class="image-wrapper">
        <img src="${item.image}" alt="img">
        <button class="btn" onclick="addToBag(${item.id})">Add to Bag</button>
      </div>
      <div class="rating">${item.rating.stars} ⭐ ${item.rating.count}</div>
      <div class="company">${item.company}</div>
      <div class="product">${item.item_name}</div>
      <span class="discounted_price">Rs.${item.current_price}</span>
      <span class="original_price">Rs.${item.original_price}</span>
      <span class="discount">(Rs.${item.discount} OFF)</span>
    </div>
  </a>`;
});
// let item={
//     item_image:'images/8.jpg',
//     rating:{
//         stars:4.2,
//         count:461
//     },
//     company:"KIMAYRA",
//     item_name:"Floral Printed Kurta Set",
//     current_price:1400,
//     original_price:3599,
//     discount:2199

// }
itemcontainer.innerHTML = innerHML;

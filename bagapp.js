let bagitemsobject;
onLoad();
function onLoad() {
  loaditemobjects();
  displaybagitem();
  displaybagitemsummary();
}
function loaditemobjects() {
  bagitemsobject = BagItems.map((itemId) => {
    for (let i = 0; i < items.length; i++) {
      if (itemId == items[i].id) {
        return items[i];
      }
    }
  });
  console.log(bagitemsobject);
}
function displaybagitem() {
  console.log(BagItems);
  let containerelement = document.querySelector(".bagitems-container");
  let innerHtML = "";
  bagitemsobject.forEach((bagitem) => {
    innerHtML += generatehtml(bagitem);
  });
  containerelement.innerHTML = innerHtML;
}
function displaybagitemsummary() {
  let containerelement2 = document.querySelector(".total");
  let innerHtML = generatehtml2();

  containerelement2.innerHTML = innerHtML;
}
function removefrombag(itemid) {
  BagItems = BagItems.filter((bagitemid) => {
    return Number(bagitemid) !== Number(itemid);
  });
  localStorage.setItem("BagItems", JSON.stringify(BagItems));
  loaditemobjects();
  displaybagitems(); //from app.js to load the count of bag item on header
  displaybagitem();
  displaybagitemsummary();
}
function generatehtml(item) {
  return `<div class="bagitem-container">
            <div class="image">
            <div class="img">
            <a href="#">
              <img src="${item.image}" alt="Product Image"  />
            </a></div>
            
            <button class="resetbtn" onclick="removefrombag(${item.id})"> DISCARD ITEM</button>
            
            </div>
            <div class="bagitem-details">
            <div class="company">${item.company}</div>
            <div class="product">${item.item_name}</div>
            <span class="discounted_price">Rs.${item.current_price}</span>
            <span class="original_price">Rs.${item.original_price}</span>
            <span class="discount">(${item.discount}%)</span>
            <div class="returndetails">
            <span class="return">${item.return_period} </span>
            <span class="returntext">return available</span>
            </div>
            <div class="deliverydetails">
            <span class="deliverytext">Delivered by </span>
            <span class="date">${item.delivery_date}</span>
            </div>
            </div>
          </div>`;
}
function generatehtml2() {
  let totalmrp = 0;
  let totaldiscount = 0;
  let totalamount = 0;
  bagitemsobject.forEach((bagitem) => {
    totalmrp += bagitem.original_price;
    totaldiscount += Math.ceil(
      bagitem.discount * bagitem.original_price * 0.01
    );
    totalamount = totalmrp - totaldiscount + 99;
  });
  return `<div class="price-details-box">
            <h3>PRICE DETAILS (${BagItems.length} items)</h3>
             <div class="detail-row">
               <span>Total MRP</span>
               <span>Rs ${totalmrp}</span>
        </div>
        <div class="detail-row">
        <span>Discount on MRP</span>
        <span class="discount">-Rs ${totaldiscount}</span>
       </div>
       <div class="detail-row">
          <span>Convenience Fee</span>
            <span>Rs 99</span>
               </div>
           <hr />
         <div class="detail-row total">
         <span>Total Amount</span>
           <span>Rs ${totalamount}</span>
          </div>
           <button class="place-order-btn" onclick="window.location.href='orderpayment.html'">PLACE ORDER</button>
          </div>`;
}

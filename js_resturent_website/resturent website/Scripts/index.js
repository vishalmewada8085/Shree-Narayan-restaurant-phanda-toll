let OrderItems;
onLoad();
function onLoad(){
  let OrderItemsStr = localStorage.getItem('OrderItems');
  OrderItems = OrderItemsStr ? JSON.parse(OrderItemsStr) : [];
  MainCourse();
  displayOrderIcon();
}

function displayOrderIcon(){
  let orderItemsElement = document.querySelector('.order_items_count');
  if(OrderItems.length >0){
    orderItemsElement.style.visibility = 'visible';
    orderItemsElement.innerText = OrderItems.length;
  }else{
    orderItemsElement.style.visibility = 'hidden';
  }
}
function addToOrder(Itemid){
  OrderItems.push(Itemid);
  localStorage.setItem('OrderItems',JSON.stringify(OrderItems));
  displayOrderIcon();
}

function MainCourse(){
    let itemsContainerElement = document.querySelector('.items_container');
    if(!itemsContainerElement){
      return;
    }

      let innerhtml = '';
      items.forEach(item =>{
        innerhtml+=`
      <div class="item_container">
            <img class="item_image" src="${item.item_image}" alt="item_image">
            <div class="item_rating"> ${item.rating.stars} ⭐ | ${item.rating.NoOfReview}</div>
            <div class="item_name">${item.item_name}</div>
            <div class="item_description">${item.item_description}</div>
            <div class="price">
                <span class="current_price">Rs ${item.current_price}</span>
                <span class="Original_price">Rs ${item.originalPrice}</span>
                <span class="Discount">(${item.Discount}% OFF)</span>
            </div>

            <button class="Button_Add_Order" onclick="addToOrder(${item.id})">Add to Order</button>
        </div>`
      });
      itemsContainerElement.innerHTML =innerhtml;
}

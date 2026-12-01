const DELIVERY_FEES = 0;
let orderItemObjects;

loadOrdersPage();

function loadOrdersPage() {
    loadOrderItemObjects();
    displayOrderItems();
    displayOrderSummary();
}


// Load food objects using saved IDs
function loadOrderItemObjects() {

    orderItemObjects = OrderItems.map(itemId => {
        return items.find(item => item.id == itemId);
    }).filter(item => item !== undefined);
}


// Display ordered food items
function displayOrderItems() {

    let containerElement = document.querySelector('.order-items-container');

    if (!containerElement) return;

    let innerHTML = '';

    if (orderItemObjects.length === 0) {
        containerElement.innerHTML = '<h2>Your order list is empty!</h2>';
        return;
    }

    orderItemObjects.forEach(item => {
        innerHTML += generateItemHTML(item);
    });

    containerElement.innerHTML = innerHTML;
}


// Display order summary
function displayOrderSummary() {

    let orderSummaryElement = document.querySelector('.order-summary');

    if (!orderSummaryElement) return;

    let totalItems = orderItemObjects.length;
    let totalMRP = 0;
    let totalDiscount = 0;

    orderItemObjects.forEach(item => {
        totalMRP += Number(item.originalPrice);
        totalDiscount += Number(item.originalPrice) - Number(item.current_price);
    });

    let finalPayment = totalMRP - totalDiscount + DELIVERY_FEES;

    if (totalItems === 0) {
        orderSummaryElement.innerHTML = '';
        return;
    }

    orderSummaryElement.innerHTML = `
        <div class="order-details-container">

            <div class="price-header">
                PRICE DETAILS (${totalItems} Items)
            </div>

            <div class="price-item">
                <span>Total MRP</span>
                <span class="price-item-value">₹${totalMRP}</span>
            </div>

            <div class="price-item">
                <span>Discount on MRP</span>
                <span class="price-item-value priceDetail-base-discount">
                    -₹${totalDiscount}
                </span>
            </div>

            <div class="price-item">
                <span>Delivery Fee</span>
                <span class="price-item-value">₹${DELIVERY_FEES}</span>
            </div>

            <hr>

            <div class="price-footer">
                <span>Total Amount</span>
                <span class="price-item-value">₹${finalPayment}</span>
            </div>

        </div>

        <button class="btn-confirm-order">
            CONFIRM ORDER
        </button>
    `;
}


// Remove food from order list
function removeFromOrder(itemId) {

    OrderItems = OrderItems.filter(id => id != itemId);

    localStorage.setItem('OrderItems', JSON.stringify(OrderItems));

    loadOrderItemObjects();
    displayOrderIcon();
    displayOrderItems();
    displayOrderSummary();
}


// Generate individual food HTML
function generateItemHTML(item) {

    return `
        <div class="order-item-container">

            <div class="item-left-part">
                <img class="order-item-img" src="../${item.item_image}">
            </div>

            <div class="item-right-part">

                <div class="item_name">${item.item_name}</div>

                <div class="item_description">
                    ${item.item_description}
                </div>

                <div class="price">
                    <span class="current_price">
                        Rs ${item.current_price}
                    </span>

                    <span class="Original_price">
                        Rs ${item.originalPrice}
                    </span>

                    <span class="Discount">
                        (${item.Discount}% OFF)
                    </span>
                </div>

                <div class="preparation-period">
                    <span class="preparation-period-time">
                        ${item.preparation_time}
                    </span>
                    preparation time
                </div>

                <div class="delivery-details">
                    Delivery in
                    <span class="delivery-details-time">
                        ${item.delivery_time}
                    </span>
                </div>

            </div>

            <div class="remove-from-order"
                 onclick="removeFromOrder('${item.id}')">
                ×
            </div>

        </div>
    `;
}
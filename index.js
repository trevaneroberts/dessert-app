import { dessertArray } from '/data.js'

const menuContainer = document.getElementById("menu-container")
const orderContainer = document.getElementById("order-container")
const paymentModal = document.getElementById('payment-modal')
const nameInput = document.getElementById('name-input')

menuContainer.innerHTML = dessertArray.map(item =>{
    return `
        <div class="menu-item">
            <div class="menu-left">
                <div class="emoji">${item.emoji}</div>
                
                <div class="menu-info">
                    <h2>${item.name}</h2>
                    <h3>$${item.price}</h3> 
                </div>
            </div>
            
            <button class="add-btn" data-id="${item.id}">+</button> 
        </div>
    `
}).join("")

let orderArray = []

document.addEventListener('click', function(e) {
    if (e.target.dataset.id){
        const itemId = e.target.dataset.id
        
        const selectedItem = dessertArray.filter(function(item){
            return item.id == itemId
        })
        orderArray.push(selectedItem[0])
    }  
    
    if(e.target.dataset.remove){
        const removeId = e.target.dataset.remove
        
        orderArray = orderArray.filter(function(item){
            return item.id != removeId
        })
    }
    
    const orderHtml = orderArray.map(item =>{
        return `
            <div class = "order-item">
                <div class = "order-item-left">
                    <span class = "order-item-name">${item.name}</span>
                    <button class="remove-btn" data-remove="${item.id}">remove</button>

                                
                <div class = "order-item-right">
                    <span class = "order-price">$${item.price}</span>
            </div>
                </div>
                </div>
        `
    }).join('')      
    
    const totalPrice = orderArray.reduce(function(total,item){
    return total + item.price
},0)

if (orderArray.length > 0) {
        orderContainer.innerHTML = `
            <div class="order-section">
                <h3 class="order-title">Your Order</h3>
                
                <div class="order-items">
                    ${orderHtml}
                </div>
                
                <div class="order-divider"></div>
                
                <div class="total-row">
                    <span class="total-label">Total price:</span>
                    <span class="total-price">$${totalPrice}</span>
                </div>
                <button id="complete-order" class="complete-order-btn">Complete Order</button>
            </div>
        `
    } else {
        orderContainer.innerHTML = ""
    }
if (e.target.id === 'complete-order'){
    paymentModal.style.display = 'flex'
}

if (e.target.id === 'pay-btn'){
   const inputs = document.querySelectorAll('.modal-content input')
   
   let allFilled = true
   
   inputs.forEach(input =>{
        if (input.value === ''){
                allFilled = false
        }
   })
    
   if (!allFilled){
    alert("Please fill in all fields.")
    return
   }
   
   orderContainer.innerHTML = `
   <div class = "thank-you">
        <p>Thanks, ${nameInput.value}! Your order is on its way! 😄</p>
    </div>
   `
   paymentModal.style.display = 'none'
   orderArray = []
}     
})


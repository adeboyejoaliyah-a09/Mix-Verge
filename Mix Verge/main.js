let cart = [];
let total = 0;

function addToCart(item, price) {
  cart.push({ item, price });
  total += price;

  const cartList = document.getElementById('cart-items');
  const listItem = document.createElement('li');
  listItem.textContent = `item - ₦{price}`;
  cartList.appendChild(listItem);

  document.getElementById('total').textContent = total;
}

function payWithPaystack() {
  let handler = PaystackPop.setup({
    key: 'YOUR_PUBLIC_KEY', // Replace with your Paystack public key
    email: 'customer@example.com', // Optional: collect user email
    amount: total * 100,
    currency: 'NGN',

ref: '' + Math.floor(Math.random() * 1000000000 + 1),
    callback: function(response) {
      alert('Payment complete! Reference: ' + response.reference);
    },
    onClose: function() {
      alert('Transaction cancelled.');
    }
  });
  handler.openIframe();
}
document.getElementById("book").addEventListener("submit", function(e) {
      e.preventDefault();
      emailjs.sendForm("service_m1f2hjd)", "template_rprekvp", this)
        .then(() => {
          alert("Booking sent! We'll get in touch shortly.");
          this.reset();
        }, (error) => {
          alert("Oops! Something went wrong. Please try again.");
          console.log(error);
        });
    });
document.getElementById('appointment-form').addEventListener('submit', function(e) {
  e.preventDefault();

  emailjs.sendForm('service_m1f2hjd', 'template_rprekvp', this)
    .then(function() {
      alert('Appointment sent successfully!');
    }, function(error) {
      alert('Failed to send. Please try again.');
      console.log(error);
    });
});
emailjs.send("","template_rprekvp",{
order_id: " Coctail",
orders: "Cocktails 50cl",
image_url: "images/her.jpeg",
name: "Aliyah ",
units: 2,
price: 4500,
cost: 5000,
email: "adeboyejoaliyah@gmail.com",
});


const form = document.getElementById('booking-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  const +2348106410164 = '+2348106410164'; // replace with your WhatsApp number
  const text = `Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;
  const https://wa.me/2348106410164? = `https://api.whatsapp.com/send?phone=${+2348106410164}&text=${text}`;
  window.open(https://wa.me/2348106410164?, '_blank');
});
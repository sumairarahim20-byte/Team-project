let cartCount = 0;
document.querySelectorAll('.product-card-dark button, .popular-card').forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    document.getElementById('cartCount').innerText = cartCount;
    alert("Added to Cart! Total: " + cartCount);
  });
});






/* new scention */


// function toggleAbout() {
//   const aboutText = document.getElementById('aboutText');
//   const btn = document.querySelector('.show-more-btn');
  
//   aboutText.classList.toggle('expanded');
  
//   if(aboutText.classList.contains('expanded')){
//     btn.innerText = 'Show Less';
//   } else {
//     btn.innerText = 'Show More';
//   }
// }
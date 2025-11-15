  // Simple visitor counter using localStorage
  
  let eyeglassesDetails = localStorage.getItem("eyeglasses") ;
  let sunglassesDetails = localStorage.getItem("sunglasses");
        document.addEventListener('DOMContentLoaded', function() {
            // Visitor counter
            let count = localStorage.getItem('visitorCount') || 0;
            count++;
            localStorage.setItem('visitorCount', count);
            document.getElementById('visitorCount').textContent = count;
            
            // Smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if(targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if(targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
            
            // Navbar background on scroll
            window.addEventListener('scroll', function() {
                const navbar = document.querySelector('.navbar');
                if(window.scrollY > 50) {
                    navbar.classList.add('bg-dark');
                } else {
                    navbar.classList.remove('bg-dark');
                }
            });
        });
        async function showsunglassesDetails(ids){
    const products = await fetch("assets/data/data.json");
    const res = await products.json()
    const currentItem = res.find(item => item.id == ids)
    localStorage.setItem("lens", JSON.stringify(currentItem));
    window.localStorage.href = 'sunglassesdetail.html'
}
let product = document.getElementById("product");

const showProducts = async () => {
    const products = await fetch("assets/data/data.json");
    const res = await products.json()
    console.log(res);
    res.map((glasses, index) => {
        product.innerHTML += `
                <div class="col-lg-4 col-md-6 mb-4">
            <div class="card">
                <img src="${glasses.image}"
                    class="card-img-top" alt="Oakley Flak 2.0">
                <div class="card-body">
                    <h5 class="card-title">${glasses.brand}</h5>
                    <p class="card-text"> ${glasses.FrameColor}</p>
                    <div class="d-flex justify-content-between align-items-center">
                    <span class="h5 mb-0">Rs ${glasses.price}</span>
                        <br>
                        <a onclick="showsunglassesDetails(${glasses.id})" class="btn btn-primary">View Details</a>
                        
                    </div>
                </div>
            </div>
        </div>
        `
    })
    
}
showProducts()



let lens  =document.getElementById("lens");
const showLens = async () => {
    const products = await fetch("assets/data/lenses.json");
    const res = await products.json()
    console.log(res);
    res.map((glasses) => {
        lens.innerHTML += `
                <div class="col-lg-4 col-md-6 mb-4">
            <div class="card">
                <img src="${glasses.image}"
                    class="card-img-top" alt="Oakley Flak 2.0">
                <div class="card-body">
                    <h5 class="card-title">${glasses.color}</h5>
                    <p class="card-text"> ${glasses.material}</p>
                    <div class="d-flex justify-content-between align-items-center">
                    <span class="h5 mb-0">Rs ${glasses.price}</span>
                        <br>
                        <a href="lensdetail.html" onclick="showDetails()" class="btn btn-primary">View Details</a>
                        
                    </div>
                </div>
            </div>
        </div>
        `
    })
}
showLens()


let eyeglasses = document.getElementById("eyeglasses")

const eyeglasse = async () => {
    const data = await fetch("assets/data/eyeglasses.json");
    const res = await data.json()
    res.map((glasses) => {
        eyeglasses.innerHTML += `
                <div class="col-lg-4 col-md-6 mb-4">
            <div class="card">
                <img src="${glasses.image}"
                    class="card-img-top" alt="Oakley Flak 2.0">
                <div class="card-body">
                    <h5 class="card-title">${glasses.color}</h5>
                    <p class="card-text"> ${glasses.slug}</p>
                    <div class="d-flex justify-content-between align-items-center">
                    <span class="h5 mb-0">Rs ${glasses.price}</span>
                        <br>
                        <a href="eyeglassesDetail.html" onclick="showDetails()" class="btn btn-primary">View Details</a>
                        
                    </div>
                </div>
            </div>
        </div>
        `
    })
}

eyeglasse()

function myfunction(){
    let x = document.getElementById("filter").value;
    
}
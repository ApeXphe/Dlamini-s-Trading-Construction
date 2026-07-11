const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function showSlide(index){

    slides.forEach((slide)=>{
        slide.classList.remove("active");
    });

    dots.forEach((dot)=>{
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");

}

setInterval(()=>{

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;

    }

    showSlide(currentSlide);

},5000);

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});



const hamburger = document.getElementById("hamburger");
const sideMenu = document.getElementById("sideMenu");
const closeBtn = document.getElementById("closeBtn");

if (hamburger && sideMenu) {

    hamburger.addEventListener("click", function () {
        sideMenu.classList.add("active");
    });

}

if (closeBtn && sideMenu) {

    closeBtn.addEventListener("click", function () {
        sideMenu.classList.remove("active");
    });

}

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            const speed = 200;

            const update = () => {

                const current = +counter.innerText;

                const increment = Math.ceil(target / speed);

                if(current < target){

                    counter.innerText = current + increment;

                    setTimeout(update,10);

                }else{

                    counter.innerText = target + "+";

                }

            };

            update();

            observer.unobserve(counter);

        }

    });

});

counters.forEach(counter => observer.observe(counter));

if(topBtn){

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 400){

            topBtn.style.display="block";

        }else{

            topBtn.style.display="none";

        }

    });

    topBtn.onclick=()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    };

}

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

window.addEventListener("scroll",()=>{

    const winScroll = document.documentElement.scrollTop;

    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    const scrolled = (winScroll / height) * 100;

    const progressBar = document.getElementById("progressBar");

if(progressBar){

    progressBar.style.width = scrolled + "%";

}

});

const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {

    quoteForm.addEventListener("submit", function(e){

        e.preventDefault();

        const name = document.getElementById("name").value;

        const phone = document.getElementById("phone").value;

        const email = document.getElementById("email").value;

        const service = document.getElementById("service").value;

        const location = document.getElementById("location").value;

        const message = document.getElementById("message").value;

        const whatsappNumber = "27827343376"; // Replace with your client's WhatsApp number

        const text =
`Hello Dlamini's Trading & Construction,

I'd like to request a FREE quotation.

Name: ${name}

Phone: ${phone}

Email: ${email}

Service Required: ${service}

Project Location: ${location}

Project Details:
${message}`;

        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank");

    });

}


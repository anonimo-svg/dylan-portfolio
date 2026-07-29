// ==========================
// QUITAR LOADER
// ==========================

window.addEventListener("load",()=>{

    const loader = document.querySelector(".loader");

    setTimeout(()=>{

        loader.style.opacity="0";
        loader.style.transition="0.5s";

        setTimeout(()=>{

            loader.style.display="none";

        },500);


    },800);


});




// ==========================
// LUZ SIGUIENDO EL MOUSE
// ==========================

const light = document.querySelector(".mouse-light");


document.addEventListener("mousemove",(e)=>{

    light.style.left = e.clientX + "px";

    light.style.top = e.clientY + "px";

});





// ==========================
// PARTICULAS
// ==========================

const canvas = document.getElementById("particles");

const ctx = canvas.getContext("2d");


canvas.width = window.innerWidth;

canvas.height = window.innerHeight;



let particles = [];



for(let i = 0; i < 100; i++){

    particles.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        size:Math.random()*3,

        speedX:(Math.random()-0.5)*0.5,

        speedY:(Math.random()-0.5)*0.5

    });

}





function drawParticles(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach(p=>{


        ctx.beginPath();


        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI*2
        );


        ctx.fillStyle="#8b5cf6";


        ctx.fill();



        p.x += p.speedX;

        p.y += p.speedY;



        if(p.x < 0 || p.x > canvas.width){

            p.speedX *= -1;

        }


        if(p.y < 0 || p.y > canvas.height){

            p.speedY *= -1;

        }


    });


    requestAnimationFrame(drawParticles);


}



drawParticles();





// ==========================
// AJUSTAR CANVAS AL CAMBIAR TAMAÑO
// ==========================


window.addEventListener("resize",()=>{

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

});





// ==========================
// COPIAR DISCORD
// ==========================


function copyDiscord(){


    navigator.clipboard.writeText(
        "0x44594c414e"
    );


    alert("Discord copiado ✅");


}





// ==========================
// ANIMACIONES SCROLL
// ==========================


const elements = document.querySelectorAll(
    ".card, .project, .hero-card, .about, .contact"
);



const observer = new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


    if(entry.isIntersecting){


        entry.target.style.opacity="1";

        entry.target.style.transform="translateY(0)";


    }


});


},
{
    threshold:0.15
});




elements.forEach(element=>{


    element.style.opacity="0";

    element.style.transform="translateY(40px)";

    element.style.transition="0.8s ease";


    observer.observe(element);


});





// ==========================
// AÑO AUTOMATICO
// ==========================


const footer = document.querySelector("footer p");


if(footer){

    footer.innerHTML =
    `© ${new Date().getFullYear()} Dylan | Discord Bot Developer`;

}
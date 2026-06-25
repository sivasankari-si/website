window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.opacity="0";

setTimeout(()=>{

document.getElementById("loader").style.display="none";

const site =
document.getElementById("website-content");

site.style.opacity="1";
site.style.transform="translateY(0)";

},1000);

},5000);

});

function openModal(imageSrc){

    document.getElementById("imageModal")
        .style.display = "flex";

    document.getElementById("modalImage")
        .src = imageSrc;
}

function closeModal(){

    document.getElementById("imageModal")
        .style.display = "none";
}

document
.querySelector('.menu-gallery')
.addEventListener('click', function(e){

    e.preventDefault();

    document
    .getElementById('gallery')
    .scrollIntoView({

        behavior:'smooth',
        block:'start'

    });

});

document
.querySelector('.view-btn')
.addEventListener('click', function(e){

    e.preventDefault();

    document
    .getElementById('btn')
    .scrollIntoView({

        behavior:'smooth',
        block:'start'

    });

});
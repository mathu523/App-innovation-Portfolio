// Navbar functions

let minicounter=1;
function toggleMenu(cnt) {
        minicounter+=cnt;
        console.log(minicounter)
        if(minicounter%2 == 0)
        {
            document.getElementById("menu").style.display="block";
        }
        else{
            document.getElementById("menu").style.display="none";
        }
}

let counter=1;
function Dropdown(count) {

        counter+=count;
        
        if(counter%2 == 0)
        {
            document.getElementById("dropdown-menu").style.display="block";
        }
        else{
            document.getElementById("dropdown-menu").style.display="none";
        }
}

// navbar end

// slidee

let slideIndex = 1;
let slides = document.getElementsByClassName("slide");


function slidechange(currentIntex){

    slideIndex+=currentIntex;
    if(slideIndex <  0)
    {
        slideIndex=slides.length-1;
    }
    else if(slideIndex >= slides.length){
        slideIndex=0;
    }
    changeSlide();
}
changeSlide();
function changeSlide(){

    for(let i=0; i<slides.length;i++)
    {
        slides[i].style.display = "none";
    }
    slides[slideIndex].style.display="block";
}
// content text animi


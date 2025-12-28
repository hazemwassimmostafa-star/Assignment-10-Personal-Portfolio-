
//switching
function dark() {

    var htmlTag = document.documentElement;
    var currentTheme = htmlTag.getAttribute("data-bs-theme");
    if (currentTheme === "dark") {

        htmlTag.setAttribute("data-bs-theme", "light");
        htmlTag.classList.remove("dark");
        console.log("تم التغيير إلى الفاتح");
    } else {
        htmlTag.setAttribute("data-bs-theme", "dark");
        htmlTag.classList.add("dark");
        console.log("تم التغيير إلى الداكن");
    }
}
dark();
console.log("hi")


var navBar = document.getElementsByTagName("nav")[0];


if (navBar) {
    var navLinks = navBar.getElementsByTagName("a");

    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", function () {


            for (var j = 0; j < navLinks.length; j++) {
                navLinks[j].classList.remove("underline");
            }


            this.classList.add("underline");


        });
    }
}
///


///

// underline while scrole 


lid = navBar.getElementsByTagName("a");

for (var i = 0; i < lid.length; i++) {
    lid[i].addEventListener("click", function(event) {
        
        var thehref = this.getAttribute("href");
        
        
        var targetSectionId = thehref.replace("#", ""); 

       
        var targetElement = document.getElementById(targetSectionId);

        if (targetElement) {
            console.log("Success! Found the section: " + targetSectionId);
           
        }

        console.log("Clicked Link Href: ", thehref);
    });
}

// try crsuers ///
var prevcar = document.getElementById("testimonials-carousel");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var cards = prevcar.getElementsByClassName("testimonial-card");

var currentIndex = 0;


function slide(index) {
    if (cards[index]) {
        cards[index].scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        });
    }
}


nextBtn.addEventListener("click", function() {
    if (currentIndex < cards.length - 1) {
        currentIndex++;
    } else {
        currentIndex = 0; 
    }
  
    slide(currentIndex);
});


prevBtn.addEventListener("click", function() {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = cards.length - 1; 
    }
   
    slide(currentIndex);
});


window.addEventListener("resize", function() {
    slide(currentIndex);
});
/////

/// rocket to top/////

var rockbtn = document.getElementById("rock");
function rockt() {

    if (window.scrollY > 350) {
        rockbtn.classList.add("show");
    } else {
        rockbtn.classList.remove("show");
    }
}

window.addEventListener("scroll", rockt);





/////////////




/////////////

/*

////dumb code////
//console.log(prevcar);
// for(var i =0;i<prevcar.length; i++){
// console.log(prevcar[i]);
// //console.log([i])
// }
//////
// if (lid.length > 0) {
//     for (var i = 0; i < lid.length; i++) {
//         var thelink = lid[i].getAttribute("href"); // Notice the [0]
//         console.log(thelink);
//     }
// }
/// try to get id 
// 

function rockt(){
var rockbtn= document.getElementById("rock")
console.log(rockbtn);
if (window.scrollY > 300) {
        rockbtn.classList.add("show");
    } else {
        rockbtn.classList.remove("show");
    }

}
rockt()

/////////////
;;;;;;;;;;;;;
lid = navBar.getElementsByTagName("a");

for (var i = 0; i < lid.length; i++) {
    lid[i].addEventListener("click", function(event) {
        var theid = this.getAttribute("id");
        var thehref = this.getAttribute("href");
if(thehref===theid) 
    {
console.log("hitest")

}

        console.log("Clicked Link ID: ", theid);
        console.log("Clicked Link Href: ", thehref);

   
    });
}
*/
const sc = ScrollReveal ({
    distance : "70px",
    duration : 3000,
    delay : 500,
    reset : true
});

sc.reveal ('.game-text',{delay:300, origin : 'top'});
sc.reveal (".game-img",{delay:300, origin : "top"});
sc.reveal (".icons",{delay:300, origin : "left"});
sc.reveal (".sdown",{delay:300, origin : "top"});


let bxmenu = document.querySelector("#menu-icons");
let bxnav = document.querySelector(".nav");
bxmenu.onclick = function() {
    bxmenu.classList.toggle("bx-x");
    bxnav.classList.toggle("open");

}

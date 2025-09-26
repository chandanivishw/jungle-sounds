let img = document.querySelectorAll(".img");
let imgLen = img.length;
for (let i = 0; i < imgLen; i++) {
    img[i].addEventListener("click", () => {
        imgText = img[i].textContent;
        // console.log(imgText);
        playSound(imgText);

    })


}
function playSound(key) {
    setTimeout(()=>{

   
    switch (key) {
        case "lion":
            let l = new Audio("sounds/lion.mp3");
            l.play();
            break;
        case "tiger":
            let t = new Audio("sounds/tiger.mp3");
            t.play();
            break;
        case "elephant":
            let e = new Audio("sounds/elephant.mp3");
            e.play();
            break;
        case "monkey":
            let m = new Audio("sounds/monkey.mp3");
            m.play();
            break;
        case "wolf":
            let w = new Audio("sounds/wolf.mp3");
            w.play();
            break;
        case "horse":
            let h = new Audio("sounds/horse.mp3");
            h.play();
            break;
        case "cat":
            let c = new Audio("sounds/cat.mp3");
            c.play();
            break;
        case "dog":
            let d = new Audio("sounds/dog.mp3");
            d.play();
            break;
          case "parrot":
            let prt = new Audio("sounds/parrot.mp3");
            prt.play();
            break;
        case "sparrow":
            let sprw = new Audio("sounds/sparrow.mp3");
            sprw.play();
            break;
        case "nightingale":
            let n = new Audio("sounds/nightingale.mp3");
            n.play();
            break;
        case "peacock":
            let pc = new Audio("sounds/peacock.mp3");
            pc.play();
            break;
        case "cock":
           let cock = new Audio("sounds/cock.mp3");
            cock.play();
            break;
        case "pigeon":
            let pgn = new Audio("sounds/pigeon.mp3");
            pgn.play();
            break;
        case "crow":
            let crw = new Audio("sounds/crow.mp3");
            crw.play();
            break;
        case "eagle":
            let egl = new Audio("sounds/eagle.mp3");
            egl.play();
            break;    
        default:
    }
     },100);
}
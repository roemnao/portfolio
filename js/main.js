
class eyes{
    constructor(htmlElement, spinStep){
        this.htmlElement = htmlElement;
        this.spinStep = spinStep;
        this.idle();
        setInterval(() => this.flowing(), 10000/60000);
    }
    idle(){
        this.eyeMoveStep1 = setInterval(() => {
            this.eyeMoveStep2 = setTimeout(() => {
                const status_horizontal = Math.floor(Math.random()*3);
                const status_vertical = Math.floor(Math.random()*3);
                const status_tmp = ["flex-start","center","flex-end"]
                this.htmlElement.style.alignItems = status_tmp[status_vertical];
                this.htmlElement.style.justifyContent = status_tmp[status_horizontal];
            }, Math.floor(Math.random()*1000));
        }, 4000);
    }
    flowing(){
        this.spinStep += 1;
        const spinPosition = (this.spinStep % 10001)*2*3.14/10000;
        this.htmlElement.style.top = ((Math.sin(spinPosition) + 1)/2)*(document.getElementById("container__inner").offsetHeight - this.htmlElement.offsetHeight) + "px";
        this.htmlElement.style.left = ((Math.cos(spinPosition) + 1)/2)*(document.getElementById("container__inner").offsetWidth - this.htmlElement.offsetWidth) + "px";
    }
    
    focusChange(enter, leave){
        this.htmlElement.addEventListener("mouseenter",() => {
            document.getElementById("message").textContent = enter;
        });
        this.htmlElement.addEventListener("mouseleave",() => {
            document.getElementById("message").textContent = leave;
        });
    }

    stop(link){
        clearInterval(this.eyeMoveStep1);
        clearTimeout(this.eyeMoveStep2);
        this.htmlElement.style.alignItems = "center";
        this.htmlElement.style.justifyContent = "center";
        this.htmlElement.querySelector("#iris").style.aspectRatio = "1 / 1";
        document.getElementById("noiseBackground").style.opacity = "0%";

        setTimeout(() => {
            this.htmlElement.querySelector("#iris").style.aspectRatio = "";
            document.getElementById("noiseBackground").style.opacity = "100%";
            this.idle();
            location.href = link;
        }, 1500);
    }
}


const tmp = Math.ceil(Math.random()*10000);
const eyeMain = new eyes(document.getElementById("eye_main"), tmp);
const eyeFirst = new eyes(document.getElementById("first_small"), tmp + 3333*3);
const eyeSecond = new eyes(document.getElementById("second_small"), tmp + 3333*2);
const eyeThird = new eyes(document.getElementById("third_small"), tmp + 3333);


eyeMain.focusChange("Wanna see who im I?","Who are you?");
eyeFirst.focusChange("Wanna see what I can do?","Who are you?");
eyeSecond.focusChange("Wanna contact me?","Who are you?");
eyeThird.focusChange("Uh... dont care about him, he's useless.","Who are you?");

eyeMain.htmlElement.onclick = () => {
    eyeMain.stop("infomation.html");
} 
eyeFirst.htmlElement.onclick = () => {
    eyeFirst.stop("project.html");
} 
eyeSecond.htmlElement.onclick = () => {
    eyeSecond.stop("social.html");
} 


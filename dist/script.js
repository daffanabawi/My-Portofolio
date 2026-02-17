const addPinAboutMe = document.getElementById("add-pin-aboutMe");
const addPinProject = document.getElementById("add-pin-project")
const aboutMe = document.getElementById("about-me");
const project = document.getElementById("project");
const containerBgAboutMe = document.getElementById("container-background-aboutMe")
const containerBgProject = document.getElementById("container-background-project")
const barBgAboutMe = document.getElementById("bar-background-aboutMe")
const barBgProject = document.getElementById("bar-background-project")
const heightBar = containerBgAboutMe.offsetHeight;
const lengthBar = containerBgAboutMe.offsetWidth + 24
let progress = 0
let direction = 0
let animationId = null;
const speed = 1
const mouseEnter = ['translate-x-1/8' , 'scale-120' ]

const animate = (move)=>{
    animationId = requestAnimationFrame(()=>animate(move))
    progress += direction * speed;
    progress = Math.max(0,Math.min(lengthBar,progress))
    if(move === barBgAboutMe){
      barBgAboutMe.style.height = `${heightBar}px`;
      barBgAboutMe.style.width = `${progress}px`;
      // barBgProject.style.width = 0 + "px";
    }else{
      barBgProject.style.height = `${heightBar}px`;
      barBgProject.style.width = `${progress}px`;
      // barBgAboutMe.style.width = 0 + "px";
    }
     if (progress === 0 || progress === lengthBar) {
    direction = 0;
  }
}
// animate();

// const forward = [
//   {direction: 1},
//   {pinaboutme:{
//     add: addPinAboutMe.classList.add("opacity-100"),
//     remove: addPinAboutMe.classList.remove("opacity-100")
//   }
// },
// {mouseenter: mouseEnter.forEach((item)=>aboutMe.classList.add(item))}
// ]

const forward = (pin, effect) =>{
  direction = 1
  if(pin === addPinAboutMe && effect === aboutMe){
    addPinAboutMe.classList.add("opacity-100");
 addPinAboutMe.classList.remove("opacity-0");
 mouseEnter.forEach((item)=>aboutMe.classList.add(item))
  }else{
    addPinProject.classList.add("opacity-100");
 addPinProject.classList.remove("opacity-0");
 mouseEnter.forEach((item)=>project.classList.add(item))
  }
}

const backward = (pin, effect) =>{
  direction = -1
  if(pin === addPinAboutMe && effect === aboutMe){
    addPinAboutMe.classList.add("opacity-0");
 addPinAboutMe.classList.remove("opacity-100");
 mouseEnter.forEach((item)=>aboutMe.classList.remove(item))
  }else{
    addPinProject.classList.add("opacity-0");
 addPinProject.classList.remove("opacity-100");
 mouseEnter.forEach((item)=>project.classList.remove(item))
  }
}

aboutMe.addEventListener('mouseenter', ()=>{
  animate(barBgAboutMe);
  forward(addPinAboutMe ,aboutMe)
})

aboutMe.addEventListener('mouseleave',()=>{
    animate(barBgAboutMe);
    backward(addPinAboutMe,aboutMe)
})

project.addEventListener('mouseenter', ()=>{
  animate(barBgProject)
    forward(addPinProject, project)
})

project.addEventListener('mouseleave',()=>{
  animate(barBgProject)
   backward(addPinProject, project)
})




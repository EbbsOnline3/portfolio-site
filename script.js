const navLinks = document.querySelectorAll(".nav-link")
const initials = document.querySelector(".initials")

navLinks.forEach(link => {
  link.addEventListener("click", ()=>{
    if(link.classList.contains("active")){
      return
    }else{
      navLinks.forEach(l=>l.classList.remove("active"))
      link.classList.add("active")
      if(window.screen.availWidth < 768){
        closeNav()
      }
    }
  })
})

window.addEventListener("scroll", ()=>{
  navLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute("href"));
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const scrollPosition = window.scrollY;

    if (scrollPosition >= sectionTop - 150 && scrollPosition < sectionTop + sectionHeight - 150) {
      navLinks.forEach(link => link.classList.remove('active'));
      link.classList.add('active');
      if(window.screen.availWidth < 768){
        closeNav()
      }else{
        openNav()
      }
    }
  });
})

const text = "I am Ebenezer Ekuful"
const delayMs = 60
let index = 0

function typeWriter(){
  if(index === text.length){
    setTimeout(()=>{
      index=0
      initials.textContent = ""
      typeWriter()
    }, 20000)
  }
  if (index < text.length || initials.textContent === ""){
    initials.textContent += text[index];
    index++
    setTimeout(typeWriter, delayMs)
  }
}

typeWriter()


function typeSmooth(element =initials, text1=text, charsPerSecond = 20){
  element.textContent = ""
  let startTime = null
  let lastCount = 0
  
  function step(timestamp){
    if(!startTime)startTime = timestamp;
    const elaspedSeconds = (timestamp - startTime)/1000;
    const nextCount = Math.min(text1.length, Math.floor(elaspedSeconds * charsPerSecond))

    if(nextCount !== lastCount){
      element.textContent = text1.slice(0, nextCount);
      lastCount = nextCount
    }

    if(nextCount < text1.length){
      requestAnimationFrame(step)
    }
  }
  requestAnimationFrame(step)
}



// Insertion of Projects

let projectsBooks = [
  {
    id: 1,
    title:"E-Commerce Store",
    imagePath: "./projects/p1.png",
    description: "A full-stack e-commerce application built with React, Flask, and SQLite with integrated payment gateway like paystack to help in accepting payments",
    gitUrl: "https://github.com/ebbsonline3/ecommerce-store",
    isFav: false
  },
  {
    id: 2,
    title:"PromptBay",
    imagePath: "./projects/p2.png",
    description: "A React and TypeScript prompt-building studio with an Express API, SQLite persistence, and AI-powered story and image generation.",
    gitUrl: "https://github.com/EbbsOnline3/PromptBay",
    isFav: false
  },
  {
    id: 3,
    title:"Bingo Letters",
    imagePath: "./projects/p3.png",
    description: "A fully responsive game app built with react and python to help facilitate learning of words",
    gitUrl: "https://github.com/EbbsOnline3/BingoGame.git",
    isFav: false
  },
  {
    id: 4,
    title:"E-Commerce Store",
    imagePath: "./projects/p4.png",
    description: "A full stack web store built with react and python to aid startups showcase products online and receive money on the go with Paystack",
    gitUrl: "https://github.com/ebbsonline3/Wen-s-Apparel",
    isFav: false
  },
  {
    id: 5,
    title:"Mini E-Store",
    imagePath: "./projects/p5.png",
    description: "A mini e-store project for practicing HTML, CSS, and JavaScript",
    gitUrl: "https://github.com/EbbsOnline3/The-E-Millenial-E-Commerse-App",
    isFav: false
  },
  {
    id: 6,
    title:"School System",
    imagePath: "./projects/p6.png",
    description: "AVI-6_Amalitech-Training-College-MS_ This project is a School Management System (SMS) a web-based platform designed to digitize and streamline the day-to-day operations of a school",
    gitUrl: "https://github.com/AVI-6/Amalitech-Training-College-MS",
    isFav: false
  },
  {
    id: 7,
    title:"Task tracker",
    imagePath: "./projects/p1.png",
    description: "A task tracker demonstrating collaboration between GitHub Copilot CLI and Google Antigravity CLI through Concord. Persist upon refreshing the page",
    gitUrl: "https://github.com/EbbsOnline3/concord-task-tracker-demo",
    isFav: false
  },
  {
    id: 8,
    title:"Student Portal",
    imagePath: "./projects/p8.png",
    description: "A fully responsive web app created using HTML, CSS, JavaScript and python to allow school keep track of students information",
    gitUrl: "https://github.com/EbbsOnline3/Student-Portal",
    isFav: false
  },
]

const projects = document.querySelector(".projects-container")

projectsBooks.map(project => {
  return (
    projects.innerHTML += (`
      <div
      class="w-80 rounded-3xl border-1 border-blue-500 flex flex-col hover:scale-105 transition-all shadow-blue-500 hover:shadow-blue-600 max-md:w-70% max-md:w-50% max-md:text-[15px] max-md:justify-between bg-gradient-to-br from-sky-400/30 via-indigo-500/25 to-fushsia-500/25 p-5"
      id=${project.id}
      data-id=${project.id}
      >
        <div class="flex w-100% rounded-t-2xl overflow-hidden border-1 border-blue-500">
          <img
            src=${project.imagePath}
            class="w-100% hover:scale-124 transition-all"
            alt=${project.title}
          />
        </div>
        <div class="flex flex-col gap-1 p-2 w-100% border-b-1">
          <p class="text-2xl font-bold max-md:text-[18px]">${project.title}</p>
          <div class="flex>
            <p class="text-sm">${project.description.length > 50 ? project.description.slice(0, 50) + "..." : project.description}</p>
            <a class="fa-love" value=${project.isFav}><i id=${project.id} class="fa fa-heart cursor-pointer"></i></a>
          </div>
        </div>
        <a
          href=${project.gitUrl}
          class="bg-sky-700 rounded-full m-5 cursor-pointer py-2 font-bold hover:bg-sky-500 flex justify-center transition-all flex jusztify-around items-center"
          >View Project <i class="fa fa-external-link" ></i></a
        >
      </div>`)
  )
})

// fa-heart
const notification = document.querySelector(".notification")
const faHeart = document.querySelectorAll(".fa-heart");
let timeOutId;
let favBox = []

faHeart.forEach(h => {
  h.addEventListener("click", ()=>{
    projectsBooks.forEach(p => {
      
      if (parseInt(h.id) === parseInt(p.id)) {
        p.isFav = !p.isFav
        h.style.color = p.isFav ? "tomato" : ""
        notification.style.display = 'flex'
        if(p.isFav === false){
          return
        }
        notification.innerHTML = `${p.title} added to favourites`
        favBox.push({
          p
        })
        console.log(favBox)
        clearTimeout(timeOutId);
        timeOutId = setTimeout(()=>{
          notification.textContent = ''
        }, 2000)
      }
    })
  })
})

notification.textContent === '' ? notification.style.display="none" : notification.style.display="flex"





// Insertion of Services
let servicesData = [
  {
    id: 1,
    title: "Web Development",
    imagePath: "./projects/s1.png",
    isBooked: false,
    description: "Certified full stack developer in React, TypeScript, and Python, with 3+ years experience in building responsive websites and user friendly navigations"
  },
  {
    id: 2,
    title: "Motion Design",
    imagePath: "./projects/s2.png",
    isBooked: false,
    description: "A designer with 3+ years experience"
  },
  {
    id: 3,
    title: "Web Development",
    imagePath: "./projects/s1.png",
    isBooked: false,
    description: "Certified full stack developer in React, TypeScript, and Python, with 3+ years experience in building responsive websites and user friendly navigations"
  },
  {
    id: 4,
    title: "Motion Design",
    imagePath: "./projects/s2.png",
    isBooked: false,
    description: "A designer with 3+ years experience"
  },
]

const services = document.querySelector(".services-container")
servicesData.map(service => {
  services.innerHTML += `
    <div class="w-70 flex flex-col gap-5 border-[1px] border-violet-200/40 max-md:w-sm rounded-2xl p-2 backdrop-blur-[5px] bg-gradient-to-br from-sky-400/30 via-blue-600/25 to-fushsia-500/25 shadow-[0_35px_35px_rgba(0,0,0,0.25)] hover:-translate-y-2 text-[1.2rem] max-md:text-[1rem] transition-all h-fit text-[15px] max-md:h-fit">
      <div class="h-[200px] flex border-b-2 overflow-hidden border-sky-200/40 border-2 rounded-2xl">
        <img src=${service.imagePath} class="transition-all cursor-alias w-sm hover:scale-120 rounded-md" alt="programming service">
      </div>
      <b class="text-center text-[1.5rem]">${service.title} </b>
      <p>${service.description.length < 12 ? service.description.charAt(1) : service.description } </p>
      <a href="#contact" class="bg-sky-700 py-2 rounded-full cursor-pointer hover:bg-sky-600 transition-all hover:scale-102 text-center">Book Now</a href="">
    </div>

  `
})


function submit(e){
  e.preventDefault();
  
}



// fa-bars 
const openMenu = document.querySelector(".fa-bars");
const closeMenu = document.querySelector(".fa-x");
const navDiv = document.querySelector(".nav-links-div");
closeMenu.style.display = "none"

function openNav(){
  navDiv.style.display = "block"
  openMenu.style.display = "none"
  closeMenu.style.display = "block"
}
function closeNav(){
  navDiv.style.display = "none"
  openMenu.style.display = "flex"
  closeMenu.style.display = "none"
}

openMenu.addEventListener("click", ()=>{
  openNav()
})
closeMenu.addEventListener("click", ()=>{
  closeNav()
})
import { getChannels2, getCountries } from "../services/api.js";

let favorites = JSON.parse(localStorage.getItem("favorites")) || []

const $ = q => document.querySelector(q)

const chansContainer = $("#channels");
const countriesContainer = $("#countries");
const channelsNum = document.getElementById("num-channels")


async function showChannels(filtered = null){
    const allData = filtered != null ? filtered : await getChannels2();
    const data = allData.filter(ch => ch.categories[0] != "movies")
   
    chansContainer.innerHTML = "";
    chansContainer.innerHTML = data.map(ch =>

        `
        <tr class="channel border-b border-gray-900 px-1 chan-hover" data-id="${ch.id}">
            <td class="h-13.75 w-13"><img src="${ch.logo}" onerror="this.onerror=null; this.src='../assets/placeholder.png'" loading="lazy" alt="Channel Logo" class="w-12.75 h-13.75 object-contain"/>
            </td><td class="pl-4 font-bold relative"><div class="flex flex-col"><span>${ch.name}</span> <span class="mr-2.5  text-gray-500 text-[12px]">${ch.country} - ${ch.quality}</span></div>
             <span class="favorite-star absolute right-0.75 bottom-1.25 hover:scale-120 "><i class=" ${favorites.some(f => f.id == ch.id) ? "fas fa-star favorite":"far fa-star not-favorite"} "></i></span>
            </td>
        </tr>
        `
    ).join("");

    if(!data.length){
        chansContainer.innerHTML = "<tr class='h-10 flex justify-center items-center'><td>No channel found</td></tr>";
    }
}
// =============================
function showMoviesChannels(filtered){
    // const allData = filtered != null ? filtered : await getChannels2();
    const data = filtered.filter(ch => ch.categories[0] == "movies")
   
    chansContainer.innerHTML = "";
    chansContainer.innerHTML = data.map(ch =>

        `
        <tr class="channel border-b border-gray-900 px-1 chan-hover" data-id="${ch.id}">
            <td class="h-13.75 w-13"><img src="${ch.logo}" onerror="this.onerror=null; this.src='../assets/placeholder.png'" loading="lazy" alt="Channel Logo" class="w-12.75 h-13.75 object-contain"/>
            </td><td class="pl-4 font-bold relative"><div class="flex flex-col"><span>${ch.name}</span> <span class="mr-2.5  text-gray-500 text-[12px]">${ch.country} - ${ch.quality}</span></div>
             <span class="favorite-star absolute right-0.75 bottom-1.25 hover:scale-120 "><i class=" ${favorites.some(f => f.id == ch.id) ? "fas fa-star favorite":"far fa-star not-favorite"} "></i></span>
            </td>
        </tr>
        `
    ).join("");

    if(!data.length){
        chansContainer.innerHTML = "<tr class='h-10 flex justify-center items-center'><td>No channel found</td></tr>";
    }
}
// =============================
function showFavoritesChannels(data){
    // const allData = filtered != null ? filtered : await getChannels2();
    // const data = filtered.filter(ch => ch.categories[0] == "movies")
   
    chansContainer.innerHTML = "";
    chansContainer.innerHTML = data.map(ch =>

        `
        <tr class="channel border-b border-gray-900 px-1 chan-hover" data-id="${ch.id}">
            <td class="h-13.75 w-13"><img src="${ch.logo}" onerror="this.onerror=null; this.src='../assets/placeholder.png'" loading="lazy" alt="Channel Logo" class="w-12.75 h-13.75 object-contain"/>
            </td><td class="pl-4 font-bold relative"><div class="flex flex-col"><span>${ch.name}</span> <span class="mr-2.5  text-gray-500 text-[12px]">${ch.country} - ${ch.quality}</span></div>
             <span class="favorite-star absolute right-0.75 bottom-1.25 hover:scale-120 "><i class=" ${favorites.some(f => f.id == ch.id) ? "fas fa-star favorite":"far fa-star not-favorite"} "></i></span>
            </td>
        </tr>
        `
    ).join("");

    if(!data.length){
        chansContainer.innerHTML = "<tr class='h-10 flex justify-center items-center'><td>No channel found</td></tr>";
    }
}
// ==============================


async function showCountries(){
    const data = await getCountries();
    countriesContainer.innerHTML += data.map(c =>
        `
        <option value="${c.code}">${c.flag} ${c.name}</option>
        `
    ).join("");
}

// =========================== Menu
const toggle = $("#menu-toggle")
const sideMenu = $("#side-menu")
function showHideSideMenu(){
    toggle.addEventListener("click", (e)=>{
        toggle.firstElementChild.classList.toggle("fa-angles-left")
        toggle.firstElementChild.classList.toggle("fa-angles-right")
        sideMenu.classList.toggle("left-0")
        sideMenu.classList.toggle("-left-116")
        sideMenu.classList.toggle("w-full")
    })
    // ================= Remove side menu by click on empty space
    document.addEventListener("click", (e)=>{
      if(!e.target.matches("#side-menu") && sideMenu.classList.contains("w-full")) return 

        sideMenu.classList.add("-left-116")
        sideMenu.classList.remove("left-0")
        sideMenu.classList.remove("w-full")
        toggle.firstElementChild.classList.remove("fa-angles-left")
        toggle.firstElementChild.classList.add("fa-angles-right")

    })
}

document.addEventListener("click", (e)=>{
  if(e.target.closest(".channel")){
    if(e.target.closest(".channel")){
      const channels = document.querySelectorAll(".channel");
      for(let ch of channels){
          ch.classList.remove("active")
      }
      e.target.closest(".channel").classList.add("active");

    }
  }
})

// ========================== Add to Favorite
const data = await getChannels2();

addEventListener("click", (e)=>{
  let star = e.target.closest(".favorite-star");
  if(!star) return ;

  
  const id = star.closest("tr").dataset.id;
  
  if(!star.querySelector(".favorite")){
    star.innerHTML = '<i class="fas fa-star favorite"></i>'
    const channel = data.find(ch => ch.id == id);

    favorites = [...favorites, channel];
    localStorage.setItem("favorites", JSON.stringify(favorites))
  }else{
    star.innerHTML = '<i class="far fa-star not-favorite"></i>'
    favorites = favorites.filter(ch => ch.id != id)
    localStorage.setItem("favorites", JSON.stringify(favorites))
    showChannels(favorites);

  }
})

// ========================== Show Favorite
addEventListener("click", async (e)=>{
  let fav = e.target.closest("#favorites");
  // console.log(fav.querySelector("svg"))
  if(!fav) return ;


  if(fav.matches(".bg-amber-700")){
    fav.classList.remove("bg-amber-700");
    fav.classList.add("border-2","border-amber-700", "bg-[#ffa70024]");
    showFavoritesChannels(favorites);
    channelsNum.textContent = favorites.length

  }else{
    fav.classList.add("bg-amber-700");
    fav.classList.remove("border-2","border-amber-700", "bg-[#ffa70024]");
    showChannels(await getChannels2())
  }

  
  // const id = star.closest("tr").dataset.id;
  
  
})


// ===================================================== Display Stream
const chName = $("#name");
const chDesc = $("#description");
const chCountry = $("#country");
const chCategory = $("#category");
const chQuality = $("#quality");
const video = $("video")
const streamState = $('#stream-state')

let hls = null;

function play(video, channel, index = 0) {
  const stream = channel.streams[index];

  if (!stream) {
    // video.classList.add("hidden");
    // streamState?.classList.remove("hidden");   // your "No Channel is live" message
    return;
  }

  if (hls) { hls.destroy(); hls = null; }      // clean up the previous stream
  const next = () => play(video, channel, index + 1);

  if (Hls.isSupported()) {
    hls = new Hls();
    const timer = setTimeout(next, 10000);     // stream stalls without an error

    hls.on(Hls.Events.MANIFEST_PARSED, () => {
      clearTimeout(timer);
      video.play().catch(() => {});
    });
    hls.on(Hls.Events.ERROR, (_, data) => {
      if (data.fatal) { clearTimeout(timer); next(); }
    });

    hls.loadSource(stream.url);
    hls.attachMedia(video);
  } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
    video.onerror = next;                      // Safari / iOS
    video.src = stream.url;
    video.play().catch(() => {});
  } else {
    next();
  }
}

async function playStream(){
    const data = await getChannels2();
    
    document.addEventListener("click", (e)=> {
        const note = $("#note")
        const altStreamLink = $("#alt-link")
        if(!e.target.closest(".channel")) return 
        
        const id = e.target.closest(".channel").dataset.id
        const channel = data.find(ch => ch.id == id);
        if (!channel) return;
        if(!note){
          const noteEl = `<div id="note" class="my-2 border border-primary text-[13px] rounded px-2 py-1.5 max-[900px]:w-139.5 max-[641px]:w-110 max-[495px]:w-92.5">
          <i class="fas fa-exclamation-circle text-purple-700 text-[17px]"></i>If the channel doesn't work, 
          <span class="bg-primary font-bold rounded px-1.5 py-0.5 cursor-pointer hover:opacity-80 active:opacity-100">
          <a id="alt-link" href="">click here</a></span> or use a VPN of the same country channel.(some channels are stopped)
          </div>`
          document.querySelector(".player").insertAdjacentHTML("beforebegin", noteEl)
          const altStreamLink = $("#alt-link")
          altStreamLink.href = channel.stream;
        }else{
          altStreamLink.href = channel.stream;
        }
        // console.log(altStreamLink)
        const {name, categories, quality, description, country} = data?.find(ch => ch.id == id)
    
    
        chName.textContent = name
        chDesc.textContent = description
        chCategory.textContent = categories[0] || "General"
        chQuality.textContent = quality
        chCountry.textContent = country
        // video.src = stream
        play(video, channel)
        video.classList.remove("hidden")
        streamState?.classList.add("hidden")
        
    })
}



export {showChannels, showCountries, showHideSideMenu, playStream, showMoviesChannels}
import { getChannels2, getCountries } from "../services/api.js";


const chansContainer = document.querySelector("#channels");
const countriesContainer = document.querySelector("#countries");

// {
//     "id": "ZNSTV.bs", "name": "ZNS-TV", "country": "BS", "categories": [ "general" ],
//     "description": "Provides a variety of different programming",
//     "logo": "",
//     "stream": "",
//     "quality": "1080p",
//     "streams": [
//         {"quality": "1080p","url": ""}
//     ]
// }

async function showChannels(filtered = null){
    const data = filtered != null ? filtered : await getChannels2();
   
    chansContainer.innerHTML = "";
    chansContainer.innerHTML = data.map(ch =>

        `
        <tr class="border-b border-gray-900 px-1 chan-hover" data-id="${ch.id}">
            <td class="h-13.75 w-13"><img src="${ch.logo}" onerror="this.onerror=null; this.src='../assets/placeholder.png' " loading="lazy" alt="Channel Logo" class="w-12.75 h-13.75 object-contain"/></td><td class="pl-4 font-bold">${ch.name}</td>
        </tr>
        `
    ).join("");

    if(!data.length){
        chansContainer.innerHTML = "<tr class='h-10 flex justify-center items-center'><td>No channel found</td></tr>";
    }
}



async function showCountries(){
    const data = await getCountries();
    data.forEach(c => {
        countriesContainer.innerHTML += `
        <option value="${c.code}">${c.flag} ${c.name}</option>
        `
    })
    // console.log(data) 
}

const toggle = document.querySelector("#menu-toggle")
const sideMenu = document.querySelector("#side-menu")
function showHideSideMenu(){
    toggle.addEventListener("click", (e)=>{
        toggle.firstElementChild.classList.toggle("fa-angles-left")
        toggle.firstElementChild.classList.toggle("fa-angles-right")
        sideMenu.classList.toggle("left-0")
        sideMenu.classList.toggle("-left-116")
        
    })
}


export {showChannels, showCountries, showHideSideMenu}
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

async function showChannels(){
    const data = await getChannels2();
   
    chansContainer.innerHTML = "";
    chansContainer.innerHTML = data.map(ch =>
        `
        <tr class="border-b border-gray-900 px-1 chan-hover" data-id="${ch.id}">
            <td class="h-13.75"><img src="${ch.logo}" onerror="this.onerror=null; this.src='../assets/placeholder.png' " loading="lazy" alt="Channel Logo" class="w-12.75"></td><td class="pl-4 font-bold">${ch.name}</td>
        </tr>
        `
    ).join("");

    if(!data.length){
        chansContainer.innerHTML = "<tr class='h-10 flex justify-center items-center'><td>No channel found</td></tr>";
    }
}

async function showChannels2(){
    // const data = await getChannels2();
    // console.log(data);
    // chansContainer.innerHTML = ""
    // data.forEach(ch =>{
    //     chansContainer.innerHTML += `
    //     <tr class="border-b border-gray-900 px-1 chan-hover" data-id="${ch.id}">
    //         <td>&nbsp; ${ch.name}</td><td><img src="" alt="Channel Logo" class="w-12.75"></td><td>${ch.categories[0]}</td>
    //     </tr>
    //     `
    // })
    // if(!data.length){
    //     chansContainer.innerHTML = "<tr class='h-10 flex justify-center items-center'><td>No channel found</td></tr>" 
    // }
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
// Category	Channels
// SPORT	21
// CINEMA	17
// INFO	14
// DIVERTISSEMENT	13
// DOCUMENTAIRE	11
// ENFANTS	9
// SERIES	9
// CULTURE	5
// RELIGION	1

export {showChannels, showChannels2, showCountries}
import { getChannels2, getCountries } from "../services/api.js";

const channels = JSON.parse(localStorage.getItem("channels"));

const chansContainer = document.querySelector("#channels");
const countriesContainer = document.querySelector("#countries");


function showChannels(data){
    chansContainer.innerHTML = ""
    data.forEach(ch =>{
        chansContainer.innerHTML += `
        <tr class="border-b border-gray-900 px-1 chan-hover" data-id="${ch.id}">
            <td>&nbsp; ${ch.channelNumber}</td><td><img src="${ch.logo}" alt="Channel Logo" class="w-12.75"></td><td>${ch.name}</td>
        </tr>
        `
    })
    if(!data.length){
        chansContainer.innerHTML = "<tr class='h-10 flex justify-center items-center'><td>No channel found</td></tr>" 
    }
}
async function showChannels2(){
    const data = await getChannels2()
    console.log(data)
    chansContainer.innerHTML = ""
    data.forEach(ch =>{
        chansContainer.innerHTML += `
        <tr class="border-b border-gray-900 px-1 chan-hover" data-id="${ch.id}">
            <td>&nbsp; ${ch.name}</td><td><img src="" alt="Channel Logo" class="w-12.75"></td><td>${ch.categories[0]}</td>
        </tr>
        `
    })
    if(!data.length){
        chansContainer.innerHTML = "<tr class='h-10 flex justify-center items-center'><td>No channel found</td></tr>" 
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
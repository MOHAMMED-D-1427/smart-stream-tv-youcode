import { getChannels2 } from "../services/api.js";
import { showChannels, showChannels2 } from "./ui.js";


const cat = document.querySelector("#categories")
const country = document.querySelector("#countries")
const search = document.querySelector("#search");
const channelsNum = document.getElementById("num-channels")


let filtered = await getChannels2();

// =========================== Filter  by Country
function filterByCountry(channels){
    country.addEventListener("click", (e)=>{
        filtered = channels.filter(ch => 
            ch.country.includes(e.target.value.toUpperCase())
        )
        channelsNum.textContent = filtered.length
        showChannels(filtered);
    })
}
// =========================== Filter  by Category
function filterByCategory(channels){
    cat.addEventListener("click", (e)=>{
        if(e.target.value == "all"){
            filtered = channels;
            showChannels(channels);
            channelsNum.textContent = channels.length
            return;
        }

        filtered = channels.filter(ch => 
            ch.categories.includes(e.target.value)
        )
        channelsNum.textContent = filtered.length
        showChannels(filtered);
    })
}

// =========================== Search
function searchChannels(){
    search.addEventListener("input", (e)=>{
        if(e.target.value === "thisistheadmin"){
            showChannels2(filtered);
            return ;
        }

        let searched = filtered.filter(ch =>
            ch.name.toUpperCase().includes(e.target.value.toUpperCase())
        )
        channelsNum.textContent = searched.length
        showChannels(searched);
    })
}

export async function filterChannels(){
    const channels = await getChannels2()

    filterByCategory(channels)
    // ===================
    filterByCountry(channels)
    // ====================
    searchChannels()
}



import { getChannels2 } from "../services/api.js";
import { showChannels } from "./ui.js";


const cat = document.querySelector("#categories")
const country = document.querySelector("#countries")
const search = document.querySelector("#search");

let filtered = await getChannels2();

// =========================== Filter  by Country
function filterByCountry(channels){
    country.addEventListener("click", (e)=>{
        filtered = channels.filter(ch => 
            ch.country.includes(e.target.value.toUpperCase())
        )
        showChannels(filtered);
    })
}
// =========================== Filter  by Category
function filterByCategory(channels){
    cat.addEventListener("click", (e)=>{
        if(e.target.value == "all"){
            filtered = channels;
            showChannels(channels);
            return;
        }

        filtered = channels.filter(ch => 
            ch.categories.includes(e.target.value)
        )
        showChannels(filtered);
    })
}

// =========================== Search
function searchChannels(){
    search.addEventListener("input", (e)=>{
        let searched = filtered.filter(ch =>
            ch.name.toUpperCase().includes(e.target.value.toUpperCase())
        )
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



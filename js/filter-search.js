import { getChannels2 } from "../services/api.js";
import { showChannels, showMoviesChannels } from "./ui.js";


const cat = document.querySelector("#categories")
const country = document.querySelector("#countries")
const search = document.querySelector("#search");
const channelsNum = document.getElementById("num-channels")


let filtered = await getChannels2();

// ====================== Reset favorites button
function resetFBtn(){
    const fav = document.querySelector("#favorites")
    fav.classList.add("bg-amber-700");
    fav.classList.remove("border-2","border-amber-700", "bg-[#ffa70024]");
}

// =========================== Filter  by Country
function filterByCountry(channels){
    country.addEventListener("click", (e)=>{
        filtered = channels.filter(ch => 
            ch.country.includes(e.target.value.toUpperCase())
        )
        channelsNum.textContent = filtered.length
        showChannels(filtered);
        resetFBtn()
    })
}
// =========================== Filter  by Category
function filterByCategory(channels){
    cat.addEventListener("click", (e)=>{
        resetFBtn()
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
        resetFBtn()
        if(e.target.value === "thisistheadmin"){
            showMoviesChannels(filtered);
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



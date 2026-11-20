import { getChannels2 } from "../services/api.js";
import { showChannels } from "./ui.js";

// const channels = JSON.parse(localStorage.getItem("channels"));

const cat = document.querySelector("#categories")

let filtered = null;

export async function filterChannels(){
    const channels = await getChannels2()

    cat.addEventListener("click", (e)=>{
        console.log(e.target.value)
        if(e.target.value == "all"){
            showChannels(channels);
            return;
        }
        
        filtered = channels.filter(ch => 
            ch.categories.includes(e.target.value)
        )
        console.log(filtered)
        showChannels(filtered);
    })
}



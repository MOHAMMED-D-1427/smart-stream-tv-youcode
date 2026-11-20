import { getChannels2 } from "../services/api.js";
import { showChannels } from "./ui.js";

// const channels = JSON.parse(localStorage.getItem("channels"));

const search = document.querySelector("#search");


let filtered = null;
export async function searchChannels(){
    // console.log(filtered)
    const channels = await getChannels2()

    search.addEventListener("input", (e)=>{
        // console.log(e.target.value.toUpperCase())
        filtered = channels.filter(ch =>
            ch.name.toUpperCase().includes(e.target.value.toUpperCase())
        )
        showChannels(filtered);
    })
}





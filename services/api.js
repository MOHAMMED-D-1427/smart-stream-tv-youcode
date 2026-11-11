
async function getChannels(){
    try{
        const res = await fetch("../data/channels.json");
        if(!res) throw new Error("Error!!!");
        const data = await res.json()
        // console.log(data)
        let channels = JSON.parse(localStorage.getItem("channels"));
        if(!channels){
            localStorage.setItem("channels", JSON.stringify(data));
            // console.log("Data stored");
        }
    }catch(err){
        console.log("Fetch Error: ", err.message)
    }
}

async function getCountries(){
    try{
        const res = await fetch("https://iptv-org.github.io/api/countries.json")
        if(!res) throw new Error("Error!")
        const data = await res.json()
        // console.log(data)
        return data
    }catch(err){
        console.log(err.message)
    }
}

async function getChannels2(){
     try{
        const res = await fetch("https://iptv-org.github.io/api/channels.json");
        if(!res) throw new Error("Error!!!");
        const data = await res.json()
        console.log(data)
        // let channels = JSON.parse(localStorage.getItem("channels"));
        // if(!channels){
        //     localStorage.setItem("channels", JSON.stringify(data));
        //     // console.log("Data stored");
        // }
        // return data
    }catch(err){
        console.log("Fetch Error: ", err.message)
    }
}

export {getChannels, getChannels2, getCountries};


// ==> https://iptv-org.github.io/api/streams.json
// ==> https://iptv-org.github.io/api/logos.json
// ==> https://iptv-org.github.io/api/channels.json

// ==> https://iptv-org.github.io/api/countries.json

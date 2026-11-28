

async function getCountries(){
const countries = [ "ID", "OM", "US", "IQ", "SA", "CA", "BH", "KE", "TR", "UK", "AF", "EG", "RU", "BD", "PK", "TZ", "MV", "ET", "AE", "QA", "FR", "SD", "PS", "DZ", "JO", "LB", "LY", "YE", "TN", "SY", "KW", "MA", "MR", "SO"]

    try{
        const res = await fetch("../data/countries.json")
        if(!res) throw new Error("Error!")
        const data = await res.json()
        // console.log(data)
        const filtered = data.filter(a => countries.includes(a.code))
        console.log(filtered)
        console.log(data)
        return data
    }catch(err){
        console.log(err.message)
    }
}

let channels = null
const channelsNum = document.getElementById("num-channels")
const errMsg = document.getElementById("http-error")
const loading = document.getElementById("loading")

async function getChannels2(){ // 7654 channels!
    if(channels != null) return channels

     try{
        loading.classList.remove("hidden")
        loading.classList.add("flex")
        const res = await fetch("../data/channels.json");
        // const res = await fetch("https://mohammed-d-1427.github.io/api-channels/channels.json");
        if(res.status >= 500){
            errMsg.innerHTML = `<span><i class="fas fa-exclamation-triangle text-[#ff0000f5]"></i> Something went wrong on our end. Please try again </span><i class="fa-solid fa-rotate-right bg-[#ff000052] p-1.5 border-2 border-red-700 rounded cursor-pointer hover:opacity-85"></i>`;
            errMsg.classList.remove("hidden")
            errMsg.classList.add("flex")
            setTimeout(()=>{
                errMsg.classList.add("hidden");
                errMsg.classList.remove("flex")

            }, 10000)
        }
        if(res.status == 404){
            errMsg.innerHTML = `<i class="fas fa-exclamation-triangle text-[#ff0000f5]"></i> Channels are not available currently. You can come back after 24 hours`;
            errMsg.classList.remove("hidden")
            setTimeout(()=>{
                errMsg.classList.add("hidden");
                errMsg.classList.remove("flex")

            }, 4000)

        }

        // console.log("++++++++++++>", res)
        if(!res) throw new Error("Error!!!");
        const channels = await res.json();
      
        // ============================
        channelsNum.textContent = channels.length
        return channels
        // return channels.slice(400, 700)
    
    }catch(err){
      // console.log("++++++++++++>", err)
      // console.log("++++++++++++>", err instanceof TypeError)
      if(err instanceof TypeError){
            errMsg.innerHTML = `<span><i class="fas fa-exclamation-triangle text-[#ff0000f5]"></i> Network error: check your internet connection and try again </span><i class="fa-solid fa-rotate-right bg-[#ff000052] p-1.5 border-2 border-red-700 rounded cursor-pointer hover:opacity-85"></i>`;
            errMsg.classList.remove("hidden")
            errMsg.classList.add("flex")
      }else{
          console.log("Fetch Error: ", err.message)
      }
    }finally{
        loading.classList.add("hidden")
        loading.classList.remove("flex")
        
    }
}



// ##################################################################################
// ==> https://iptv-org.github.io/api/streams.json
// ==> https://iptv-org.github.io/api/logos.json
// ==> https://iptv-org.github.io/api/channels.json

// ==> https://iptv-org.github.io/api/countries.json
// {"channel":"SpacetoonArabic.ae",
//     "feed":"SD","title":"Spacetoon Arabic",
//     "url":"https://live-uae-next.spacetoongo.com/ST_MENA_NEXT/hls/r9p2hjipmw2kl.m3u8"
//     ,"quality":"576p","labels":[],"user_agent":null,"referrer":"https://spacetoon.com"}


// ==========================>> ⚠️ Update channels <<=======================
// <option value="series">Series</option>
// <option value="movies">Movies</option>

// <option value="legislative">Legislative</option>
// <option value="lifestyle">Lifestyle</option>
// <option value="news">News</option>
// <option value="outdoor">Outdoor</option>
// <option value="public">Public</option>
// <option value="relax">Relax</option>
// <option value="religious">Religious</option>
// <option value="science">Science</option>
// <option value="shop">Shop</option>
// <option value="sports">Sports</option>
// <option value="travel">Travel</option>
// <option value="weather">Weather</option>

// [x] - Religious
// [x] - Kids
// [x] - Education
// [x] - Documentary
// [x] - News
// [x] - Outdoor
// [x] - Science
// [x] - Culture
// [x] - Auto
// [x] - Cooking
// [x] - Family
// [x] - Travel
// [x] - Weather
// [x] - General
// const countries = [
//   "US", "GB", "FR", "DZ", "BH", "KM", "DJ", "EG", "IQ", "JO", "KW", "LB", "LY", "MR", "MA", "OM", "PS", "QA", "SA", "SO", "SD", "SY", "TN", "AE", "YE"
// ]
// async function fetchJson(url) {
//   const res = await fetch(url);
//   if (!res.ok) throw new Error(`${url} → ${res.status}`);
//   return res.json();
// }

// const height = q => parseInt(q) || 0;   // "720p" -> 720, null -> 0

async function buildChannels() {
//   const base = "https://iptv-org.github.io/api";
//   const [channels, streams, logos, categories] = await Promise.all([
//     fetchJson(`${base}/channels.json`),
//     fetchJson(`${base}/streams.json`),
//     fetchJson(`${base}/logos.json`),
//     fetchJson(`${base}/categories.json`)
//   ]);
// // console.log(channels)
//   // 1. categories lookup: id -> { id, name, description }
//   const catById = new Map(categories.map(c => [c.id, c]));

//   // 2. streams grouped by channel, one stream per quality
//   const streamsByChannel = new Map();
//   for (const s of streams) {
//     if (!s.channel || !s.url.startsWith("https://") ) continue;
//         //  ======> 🔴  I remover ( s.user_agent || s.referrer) from the conditions  🔴
//     const quality = s.quality || "???p";
//     if (!streamsByChannel.has(s.channel)) streamsByChannel.set(s.channel, new Map());
//     const byQuality = streamsByChannel.get(s.channel);
//     if (!byQuality.has(quality)) byQuality.set(quality, s.url);   // keep the first one per quality
//   }

//   // 3. best logo per channel (computed once)
//   const score = l =>
//     (l.feed ? 0 : 1_000_000) +
//     (["PNG", "SVG", "WebP"].includes(l.format) ? 100_000 : 0) +
//     (l.width * l.height) / 1000;

//   const bestLogo = new Map();
//   for (const l of logos) {
//     if (!l.channel || !l.in_use || !l.url.startsWith("https://")) continue;
//     const current = bestLogo.get(l.channel);
//     if (!current || score(l) > score(current)) bestLogo.set(l.channel, l);
//   }

//   // 4. final array
//   const data = channels
//     .filter(ch =>
//       streamsByChannel.has(ch.id) && !ch.closed && !ch.replaced_by && !ch.is_nsfw && ch.categories.includes("movies") && countries.includes(ch.country)
//     )
//     .map(ch => {
//       const list = [...streamsByChannel.get(ch.id)]
//         .map(([quality, url]) => ({ quality, url }))
//         .sort((a, b) => height(b.quality) - height(a.quality));   // best first

//         return {
//         id: ch.id,
//         name: ch.name,
//         country: ch.country,
//         categories: ch.categories,
//         description: ch.categories
//           .map(id => catById.get(id)?.description)
//           .filter(Boolean)
//           .join(" · "),
//         logo: bestLogo.get(ch.id)?.url ?? null,
//         stream: list[0].url,         // default = best quality
//         quality: list[0].quality,
//         streams: list,               // all qualities: [{ quality, url }, ...]
//       };
//     });

//     console.log(data)
}

export {getChannels2, getCountries, buildChannels};
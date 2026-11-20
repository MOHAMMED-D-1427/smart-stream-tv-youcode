
async function getChannels(){
    // try{
    //     const res = await fetch("../data/channels.json");
    //     if(!res) throw new Error("Error!!!");
    //     const data = await res.json()
    //     // console.log(data)
    //     let channels = JSON.parse(localStorage.getItem("channels"));
    //     if(!channels){
    //         localStorage.setItem("channels", JSON.stringify(data));
    //         // console.log("Data stored");
    //     }
    // }catch(err){
    //     console.log("Fetch Error: ", err.message)
    // }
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

async function getChannels2(){ // 7654 channels!
     try{
        const res = await fetch("../data/channels.json");
        // const res = await fetch("https://mohammed-d-1427.github.io/api-channels/channels.json");
        
        if(!res) throw new Error("Error!!!");
        const channels = await res.json();
      
        // ============================
        console.log(channels)
        return channels
    
    }catch(err){
        console.log("Fetch Error: ", err.message)
    }
}

export {getChannels, getChannels2, getCountries};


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


// const height = q => parseInt(q) || 0;   // "720p" -> 720, null -> 0

// async function buildChannels() {
//   const base = "https://iptv-org.github.io/api";
//   const [channels, streams, logos, categories] = await Promise.all([
//     fetchJson(`${base}/channels.json`),
//     fetchJson(`${base}/streams.json`),
//     fetchJson(`${base}/logos.json`),
//     fetchJson(`${base}/categories.json`),
//   ]);

//   // 1. categories lookup: id -> { id, name, description }
//   const catById = new Map(categories.map(c => [c.id, c]));

//   // 2. streams grouped by channel, one stream per quality
//   const streamsByChannel = new Map();
//   for (const s of streams) {
//     if (!s.channel || !s.url.startsWith("https://") ) continue;
//          ======> 🔴  I remover ( s.user_agent || s.referrer) from the coditions  🔴
//     const quality = s.quality || "unknown";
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
//   return channels
//     .filter(ch =>
//       streamsByChannel.has(ch.id) && !ch.closed && !ch.replaced_by && !ch.is_nsfw
//     )
//     .map(ch => {
//       const list = [...streamsByChannel.get(ch.id)]
//         .map(([quality, url]) => ({ quality, url }))
//         .sort((a, b) => height(b.quality) - height(a.quality));   // best first

//       return {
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
// }

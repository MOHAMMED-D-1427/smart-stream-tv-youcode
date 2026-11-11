import { getChannels, getChannels2 } from "../services/api.js";
import { filterChannels } from "./filter.js";
import { searchChannels } from "./search.js";
import { showChannels, showChannels2, showCountries } from "./ui.js";

const channels = JSON.parse(localStorage.getItem("channels"));



getChannels()
getChannels2()

showCountries()
// showChannels(channels)
showChannels2()

searchChannels()

filterChannels()
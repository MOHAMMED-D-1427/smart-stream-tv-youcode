import { getChannels } from "../services/api.js";
import { filterChannels } from "./filter.js";
import { searchChannels } from "./search.js";
import { showChannels, showCountries } from "./ui.js";

const channels = JSON.parse(localStorage.getItem("channels"));



getChannels()

showCountries()
showChannels(channels)

searchChannels()

filterChannels()
import { getChannels2 } from "../services/api.js";
import { filterChannels } from "./filter.js";
import { searchChannels } from "./search.js";
import { showChannels, showCountries } from "./ui.js";




getChannels2()

showCountries()
showChannels()

searchChannels()

filterChannels()
import axios from 'axios';
import fs from 'fs';

/**
 * Calls v4 of The Odds API and returns odds data in a tabular structure
 * For details, see https://the-odds-api.com/liveapi/guides/v4/#parameters-2
 *
 * @param {string} apiKey Get an API key from https://the-odds-api.com/#get-access
 * @param {string} sportKey For a list of sport keys, see https://the-odds-api.com/sports-odds-data/sports-apis.html
 * @param {string} markets Comma separated list of betting markets. Valid values are h2h, spreads & totals
 * @param {string} regions Comma separated list of bookmaker regions. Valid values are us, uk, eu and au
 * @param {string} oddsFormat Valid values are american and decimal.
 * @param {string} dateFormat Valid values are unix and iso.
 * @return {object} A dictionary containing keys for metaData and eventData, each with a value as a 2D array (tabular) for easy output to a spreadsheet. If the request fails, event_data will be null.
 */
function fetchOdds() {
  const url = `https://auto-parts-catalog.p.rapidapi.com/artlookup/select-article-cross-references/article-id/1878343/lang-id/4?page=1&perPage=100`;
  const apiKey = '3471971288mshbceadf7913233b2p1d3080jsn2e8e12bbe2ad' // Get an API key from https://the-odds-api.com/#get-access
  const data = 'article'
  // const SPORT_KEYS = ['americanfootball_nfl', 'soccer_epl'] // For a list of sport keys, see https://the-odds-api.com/sports-odds-data/sports-apis.html
  // const markets = 'h2h' // Comma separated list of betting markets. Valid values are h2h, spreads & totals
  // const regions = 'us' // Comma separated list of bookmaker regions. Valid values are us, uk, eu and au
  // const oddsFormat = 'american' // Valid values are american and decimal.
  // const dateFormat = 'iso' // Valid values are unix and iso.
  // const bookmakers = 'fanduel'

  axios.get(url, {
    params: {
        apiKey
    }
  })
    .then(response => {
      fs.writeFile('./utils/parts.json', JSON.stringify(response.data), (err) => {
        if(err){
          console.log(err);
        }
        else {
          console.log("File written succesfully");
        }
      });
      console.log('Remaining requests',response.headers['x-ratelimit-requests-remaining'])
      console.log('Used requests',response.headers['x-ratelimit-requests-used'])

    }).catch(error => {
      console.log('Error status', error)
    });
}

console.log(fetchOdds());
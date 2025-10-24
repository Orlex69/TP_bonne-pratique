const fs = require('fs/promises');


/**
 * Permit to load a list of players from a JSON file
 * @returns {<Array<{id: number, name: string, matches: number, wins: number, hoursPlayed: number}>>} La liste des joueurs
 */
async function loadPlayers() {
  const data = await fs.readFile('./players.json', 'utf-8');
  return JSON.parse(data);
}

/**
 * Calculate the win rate of a player
 * @param {Object} player - The player object
 * @throws {Error} if player data is invalid
 * @returns {number} final percentage of win rate
 * @example
 *  calculateWinRate({wins: 10, matches: 20})
 *  console.log(player); 50
 */
function calculateWinRate(player) {
  if (!player || typeof player.matches !== 'number' || typeof player.wins !== 'number') {
    throw new Error('Invalid player data');
  }
  return player.matches === 0 ? 0 : (player.wins / player.matches) * 100;
}

/**
 * Calculate the average hours played by week by a player
 * @param {Object} player - The player object
 * @param {number} totalWeeks 
 * @throws {error} throw an error if the number of weeks is invalid
 * @returns {number} average hours played by week
 * @example
 * calculateAverageHours({hoursPlayed: 40}, 4)
 * console.log(player); 10
 */

function calculateAverageHours(player, totalWeeks) {
  if (typeof totalWeeks !== 'number' || totalWeeks <= 0) throw new Error('Invalid number of weeks');
  return player.hoursPlayed / totalWeeks;
}


/**
 * Analyze the stats of a player
 * @param {number} totalWeeks - number of total weeks
 * @returns {Array<{id: number, name: string, winRate: number, avgHours: number}>} return all the stats of a player
 * @example
 * analyzePlayerStats(12)
 * console.log(player); [{id: 1, name: 'PlayerOne', winRate: 80, avgHours: 5}]
 */
async function analyzePlayerStats(totalWeeks = 12) {
  const players = await loadPlayers();

  return players.map(p => ({
    id: p.id,
    name: p.name,
    winRate: calculateWinRate(p),
    avgHours: calculateAverageHours(p, totalWeeks)
  }));
}

/**
 * Permit to find the best player based on stats
 * @returns {Array<{id: number, name: string, winRate: number, avgHours: number}>} return the stat of the best player
 * @example 
 * findTopPlayer()
 * console.log(player); [{id: 7, name: 'PlayerSeven', winRate: 95, avgHours: 9}]
 */
async function findTopPlayer() {
  const stats = await analyzePlayerStats();
  return stats.reduce((best, current) => current.winRate > best.winRate ? current : best);
}

/**
 * Permit to generate a global report of the stats
 * @returns {Array<{averageWinRate: number, averageHours: number, mostActivePlayer: string}>} return the report with average win rate, average hours and the most active player 
 * @example 
 * generateGlobalReport()
 * console.log(report); [{averageWinRate: 52,5; averageHours: 6; mostActivePlayer: 'PlayerSeven'}]
 */
async function generateGlobalReport() {
  const stats = await analyzePlayerStats();
  const totalWinRate = stats.reduce((sum, p) => sum + p.winRate, 0);
  const totalHours = stats.reduce((sum, p) => sum + p.avgHours, 0);
  const mostActive = stats.reduce((a, b) => (a.avgHours > b.avgHours ? a : b));

  return {
    averageWinRate: totalWinRate / stats.length,
    averageHours: totalHours / stats.length,
    mostActivePlayer: mostActive.name
  };
}

/**
 * Permit to save the report on a JSON 
 * @param {Array<{averageWinRate: number, averageHours: number, mostActivePlayer:string}>} report - take the report generate before in order to save it
 * @returns {boolean} the function return true if the report is saved
 * @example 
 * saveReport([{averageWinRate: 52,5; averageHours: 6; mostActivePlayer: 'PlayerSeven'}]); True
 */
async function saveReport(report) {
  const output = JSON.stringify(report, null, 2);
  await fs.writeFile('./report.json', output, 'utf-8');
  return true;
}

/**
 * Permit to analyze, find the top players, generate and save the report
 */
async function main() {
  const stats = await analyzePlayerStats(10);
  const top = await findTopPlayer();
  const report = await generateGlobalReport();
  await saveReport({ stats, topPlayer: top, global: report });

  console.log('📊 Rapport généré avec succès !');
  console.log(`🏆 Joueur du mois : ${top.name} (${top.winRate.toFixed(1)}% de victoires)`);
  console.log(`📈 Taux de victoire moyen : ${report.averageWinRate.toFixed(2)}%`);
  console.log(`🕹️ Joueur le plus actif : ${report.mostActivePlayer}`);
}

main();

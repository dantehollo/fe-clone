const fs = require('fs').promises
const path = require('path')

async function fetchMap(mapId) {
    try {
        const mapPath = path.join(__dirname, ".", "assets", "maps", `${mapId}.json`)
        const mapData = await fs.readFile(mapPath, 'utf-8')
        return JSON.parse(mapData)
    } catch (error) {
        console.log(`Could not load map with ID: ${mapId}`, error)
        throw error
    }
}

module.exports = { fetchMap }
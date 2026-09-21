class ChapterMap {
    constructor(name, matrix) {
        // unique to call saved maps
        this.id = Math.random().toString(36)
        // display name for map
        this.name = name
        // matrix object containing the data to build a map
        this.matrix = matrix
    }

    get Id() {
        return this.id
    }

    get Name() {
        return this.name
    }

    set Name(val) {
        this.name = val
    }
    
    get Matrix() {
        return this.matrix
    }

    set Matrix(val) {
        this.matrix = val
    }
}

class TerrainSquare {
    constructor(modifiers, elevation, className) {
        // the effects the terrain will have on unit stat values
        this.modifiers = modifiers
        this.elevation = elevation
        this.className = className
    }
    
    get Modifiers() {
        return this.modifiers
    }

    set Modifiers(val) {
        this.modifiers = val
    }

    get Elevation() {
        return this.elevation
    }

    set Elevation(val) {
        this.elevation = val
    }

    get ClassName() {
        return this.className
    }

    set ClassName(val) {
        this.className = val
    }
}

const TerrainTypes = {
    // grassland
    Grassland: new TerrainSquare({movement:1,vision:1,evasion:1,accuracy:1}, 1, "grassLand"),
    // forrest
    Forrest: new TerrainSquare(),
    // desert
    Desert: new TerrainSquare(),
    // snow
    Snow: new TerrainSquare(),
    // cliff
    Cliff: new TerrainSquare(),
    // shallow water
    ShallowWater: new TerrainSquare(),
    // deep water
    DeepWater: new TerrainSquare(),
    // path
    Path: new TerrainSquare()
}

export { 
    ChapterMap, 
    TerrainTypes 
}
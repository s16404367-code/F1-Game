/**
 * F1 Game - Circuit Database
 * Contains data for all 24 F1 circuits with specifications
 */

const F1_CIRCUITS = {
    bahrain: {
        name: 'Bahrain International Circuit',
        country: 'Bahrain',
        location: 'Sakhir',
        length: 5.412, // km
        laps: 57,
        lapDistance: 305.586, // km
        firstLap: 1987,
        drsZones: 1,
        corners: 15,
        maxSpeed: 320, // km/h
        gForce: 3.7,
        tyrePaces: { soft: 1.25, medium: 1.27, hard: 1.30 },
        weather: 'hot' // typically very hot
    },

    saudiArabia: {
        name: 'Jeddah Corniche Circuit',
        country: 'Saudi Arabia',
        location: 'Jeddah',
        length: 6.174, // km
        laps: 50,
        lapDistance: 308.7, // km
        firstLap: 2021,
        drsZones: 2,
        corners: 27,
        maxSpeed: 322, // km/h - fastest street circuit
        gForce: 4.1,
        tyrePaces: { soft: 1.20, medium: 1.22, hard: 1.25 },
        weather: 'hot'
    },

    australia: {
        name: 'Albert Park',
        country: 'Australia',
        location: 'Melbourne',
        length: 5.278, // km
        laps: 58,
        lapDistance: 305.844, // km
        firstLap: 1996,
        drsZones: 2,
        corners: 16,
        maxSpeed: 318, // km/h
        gForce: 3.4,
        tyrePaces: { soft: 1.23, medium: 1.25, hard: 1.28 },
        weather: 'mild'
    },

    japan: {
        name: 'Suzuka International Racing Course',
        country: 'Japan',
        location: 'Suzuka',
        length: 5.807, // km
        laps: 53,
        lapDistance: 307.471, // km
        firstLap: 1987,
        drsZones: 1,
        corners: 18,
        maxSpeed: 340, // km/h - Very fast
        gForce: 4.3,
        tyrePaces: { soft: 1.25, medium: 1.27, hard: 1.30 },
        weather: 'mild'
    },

    china: {
        name: 'Shanghai International Circuit',
        country: 'China',
        location: 'Shanghai',
        length: 5.451, // km
        laps: 56,
        lapDistance: 305.256, // km
        firstLap: 2004,
        drsZones: 2,
        corners: 16,
        maxSpeed: 325, // km/h
        gForce: 3.5,
        tyrePaces: { soft: 1.24, medium: 1.26, hard: 1.29 },
        weather: 'variable'
    },

    monaco: {
        name: 'Circuit de Monaco',
        country: 'Monaco',
        location: 'Monte Carlo',
        length: 3.337, // km - Shortest circuit
        laps: 78,
        lapDistance: 260.286, // km
        firstLap: 1950,
        drsZones: 1,
        corners: 19,
        maxSpeed: 290, // km/h - Slowest average speed
        gForce: 2.5,
        tyrePaces: { soft: 1.10, medium: 1.12, hard: 1.15 },
        weather: 'mild',
        streetCircuit: true
    },

    canada: {
        name: 'Circuit Gilles Villeneuve',
        country: 'Canada',
        location: 'Montreal',
        length: 4.361, // km
        laps: 70,
        lapDistance: 305.27, // km
        firstLap: 1978,
        drsZones: 1,
        corners: 14,
        maxSpeed: 325, // km/h
        gForce: 3.2,
        tyrePaces: { soft: 1.19, medium: 1.21, hard: 1.24 },
        weather: 'mild'
    },

    austria: {
        name: 'Red Bull Ring',
        country: 'Austria',
        location: 'Spielberg',
        length: 4.318, // km
        laps: 71,
        lapDistance: 306.578, // km
        firstLap: 1997,
        drsZones: 3,
        corners: 10,
        maxSpeed: 330, // km/h - High speed
        gForce: 3.7,
        tyrePaces: { soft: 1.17, medium: 1.19, hard: 1.22 },
        weather: 'mild'
    },

    greatBritain: {
        name: 'Silverstone Circuit',
        country: 'United Kingdom',
        location: 'Silverstone',
        length: 5.891, // km
        laps: 52,
        lapDistance: 306.342, // km
        firstLap: 1950,
        drsZones: 3,
        corners: 18,
        maxSpeed: 335, // km/h - Very high speed
        gForce: 4.0,
        tyrePaces: { soft: 1.26, medium: 1.28, hard: 1.31 },
        weather: 'variable'
    },

    hungary: {
        name: 'Hungaroring',
        country: 'Hungary',
        location: 'Budapest',
        length: 4.381, // km
        laps: 70,
        lapDistance: 306.67, // km
        firstLap: 1986,
        drsZones: 1,
        corners: 14,
        maxSpeed: 305, // km/h - Slow
        gForce: 3.5,
        tyrePaces: { soft: 1.22, medium: 1.24, hard: 1.27 },
        weather: 'hot'
    },

    belgium: {
        name: 'Spa-Francorchamps',
        country: 'Belgium',
        location: 'Spa',
        length: 7.004, // km - Longest circuit
        laps: 44,
        lapDistance: 308.18, // km
        firstLap: 1950,
        drsZones: 3,
        corners: 19,
        maxSpeed: 355, // km/h - HIGHEST TOP SPEED
        gForce: 3.5,
        tyrePaces: { soft: 1.30, medium: 1.32, hard: 1.35 },
        weather: 'rainy'
    },

    netherlands: {
        name: 'Circuit Zandvoort',
        country: 'Netherlands',
        location: 'Zandvoort',
        length: 4.259, // km
        laps: 72,
        lapDistance: 306.252, // km
        firstLap: 1952,
        drsZones: 1,
        corners: 14,
        maxSpeed: 310, // km/h
        gForce: 3.6,
        tyrePaces: { soft: 1.19, medium: 1.21, hard: 1.24 },
        weather: 'mild'
    },

    italy: {
        name: 'Autodromo di Monza',
        country: 'Italy',
        location: 'Monza',
        length: 5.793, // km
        laps: 53,
        lapDistance: 306.85, // km
        firstLap: 1950,
        drsZones: 3,
        corners: 11,
        maxSpeed: 340, // km/h - High speed
        gForce: 3.6,
        tyrePaces: { soft: 1.26, medium: 1.28, hard: 1.31 },
        weather: 'mild'
    },

    singapore: {
        name: 'Marina Bay Street Circuit',
        country: 'Singapore',
        location: 'Singapore',
        length: 5.063, // km
        laps: 61,
        lapDistance: 308.838, // km
        firstLap: 2008,
        drsZones: 2,
        corners: 23,
        maxSpeed: 280, // km/h - Slowest
        gForce: 3.8,
        tyrePaces: { soft: 1.23, medium: 1.25, hard: 1.28 },
        weather: 'hot',
        nightRace: true,
        streetCircuit: true
    },

    azerbaijan: {
        name: 'Baku City Circuit',
        country: 'Azerbaijan',
        location: 'Baku',
        length: 6.003, // km
        laps: 51,
        lapDistance: 306.153, // km
        firstLap: 2016,
        drsZones: 3,
        corners: 17,
        maxSpeed: 325, // km/h
        gForce: 3.5,
        tyrePaces: { soft: 1.25, medium: 1.27, hard: 1.30 },
        weather: 'hot',
        streetCircuit: true
    },

    usa: {
        name: 'Circuit of The Americas',
        country: 'United States',
        location: 'Austin, Texas',
        length: 5.513, // km
        laps: 56,
        lapDistance: 308.728, // km
        firstLap: 2012,
        drsZones: 2,
        corners: 20,
        maxSpeed: 320, // km/h
        gForce: 3.9,
        tyrePaces: { soft: 1.24, medium: 1.26, hard: 1.29 },
        weather: 'hot'
    },

    mexico: {
        name: 'Autódromo Hermanos Rodríguez',
        country: 'Mexico',
        location: 'Mexico City',
        length: 4.304, // km
        laps: 71,
        lapDistance: 305.344, // km
        firstLap: 1962,
        drsZones: 3,
        corners: 17,
        maxSpeed: 335, // km/h
        gForce: 3.8,
        altitude: 2250, // meters - High altitude affects engine performance
        tyrePaces: { soft: 1.19, medium: 1.21, hard: 1.24 },
        weather: 'variable'
    },

    brazil: {
        name: 'Autódromo José Carlos Pace',
        country: 'Brazil',
        location: 'São Paulo',
        length: 4.309, // km
        laps: 71,
        lapDistance: 305.879, // km
        firstLap: 1973,
        drsZones: 1,
        corners: 15,
        maxSpeed: 320, // km/h
        gForce: 3.6,
        tyrePaces: { soft: 1.20, medium: 1.22, hard: 1.25 },
        weather: 'rainy'
    },

    lasVegas: {
        name: 'Las Vegas Street Circuit',
        country: 'United States',
        location: 'Las Vegas, Nevada',
        length: 6.120, // km
        laps: 50,
        lapDistance: 306.0, // km
        firstLap: 2023,
        drsZones: 3,
        corners: 17,
        maxSpeed: 332, // km/h - Very fast street circuit
        gForce: 3.7,
        tyrePaces: { soft: 1.26, medium: 1.28, hard: 1.31 },
        weather: 'hot',
        nightRace: true,
        streetCircuit: true
    },

    qatar: {
        name: 'Lusail International Circuit',
        country: 'Qatar',
        location: 'Lusail',
        length: 5.419, // km
        laps: 57,
        lapDistance: 308.783, // km
        firstLap: 2021,
        drsZones: 4,
        corners: 16,
        maxSpeed: 322, // km/h
        gForce: 3.6,
        tyrePaces: { soft: 1.23, medium: 1.25, hard: 1.28 },
        weather: 'hot'
    },

    abuDhabi: {
        name: 'Yas Marina Circuit',
        country: 'United Arab Emirates',
        location: 'Abu Dhabi',
        length: 5.281, // km
        laps: 58,
        lapDistance: 305.298, // km
        firstLap: 2009,
        drsZones: 2,
        corners: 21,
        maxSpeed: 320, // km/h
        gForce: 3.5,
        tyrePaces: { soft: 1.23, medium: 1.25, hard: 1.28 },
        weather: 'hot'
    }
};

/**
 * Get circuit by name or key
 */
function getCircuit(key) {
    return F1_CIRCUITS[key] || null;
}

/**
 * Get all circuits
 */
function getAllCircuits() {
    return F1_CIRCUITS;
}

/**
 * Get circuit stats summary
 */
function getCircuitStats() {
    const stats = {
        longestCircuit: { name: '', length: 0 },
        shortestCircuit: { name: '', length: 0 },
        fastestCircuit: { name: '', topSpeed: 0 },
        highestGForce: { name: '', gForce: 0 }
    };

    Object.values(F1_CIRCUITS).forEach(circuit => {
        if (circuit.length > stats.longestCircuit.length) {
            stats.longestCircuit = { name: circuit.name, length: circuit.length };
        }
        if (!stats.shortestCircuit.length || circuit.length < stats.shortestCircuit.length) {
            stats.shortestCircuit = { name: circuit.name, length: circuit.length };
        }
        if (circuit.maxSpeed > stats.fastestCircuit.topSpeed) {
            stats.fastestCircuit = { name: circuit.name, topSpeed: circuit.maxSpeed };
        }
        if (circuit.gForce > stats.highestGForce.gForce) {
            stats.highestGForce = { name: circuit.name, gForce: circuit.gForce };
        }
    });

    return stats;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { F1_CIRCUITS, getCircuit, getAllCircuits, getCircuitStats };
}

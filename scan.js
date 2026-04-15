const data = require("./package-lock.json");

const bad_packages = {
    lodash: ["4.18.1"]
};

let found_packages = false;

for (const p in data.packages) {
    const pk = data.packages[p];
    const name = pk.name || p.split("node_modules/").pop();

    if (bad_packages[name] && bad_packages[name].includes(pk.version)) {
        console.log(`bad package found !: ${name}@${pk.version}`);
        found_packages = true;
    }
    
}

if (found_packages) {
    process.exit(1);
}

console.log("safe");
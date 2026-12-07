
var groupAnagrams = function(strs) {
    let grupos = new Map();

    for (let palabra of strs) {
        let clave = palabra
            .split("")
            .sort()
            .join("");

        if (!grupos.has(clave)) {
            grupos.set(clave, []);
        }

        grupos.get(clave).push(palabra);
    }

    return Array.from(grupos.values());
};


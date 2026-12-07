
var topKFrequent = function(nums, k) {
    let frecuencia = new Map();

    for (let num of nums) {
        frecuencia.set(
            num,
            (frecuencia.get(num) || 0) + 1
        );
    }

    let grupos = Array.from(
        { length: nums.length + 1 },
        () => []
    );

    for (let [num, cantidad] of frecuencia) {
        grupos[cantidad].push(num);
    }

    let resultado = [];

    for (let i = grupos.length - 1; i >= 0; i--) {
        for (let num of grupos[i]) {
            resultado.push(num);

            if (resultado.length === k) {
                return resultado;
            }
        }
    }

    return resultado;
};

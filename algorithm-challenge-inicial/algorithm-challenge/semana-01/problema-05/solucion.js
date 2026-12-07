
var threeSum = function(nums) {
    nums.sort((a, b) => a - b);

    let resultado = [];

    for (let i = 0; i < nums.length - 2; i++) {

        if (i > 0 && nums[i] === nums[i - 1]) {
            continue;
        }

        let izquierda = i + 1;
        let derecha = nums.length - 1;

        while (izquierda < derecha) {
            let suma = nums[i] + nums[izquierda] + nums[derecha];

            if (suma === 0) {
                resultado.push([
                    nums[i],
                    nums[izquierda],
                    nums[derecha]
                ]);

                izquierda++;
                derecha--;

                while (
                    izquierda < derecha &&
                    nums[izquierda] === nums[izquierda - 1]
                ) {
                    izquierda++;
                }

                while (
                    izquierda < derecha &&
                    nums[derecha] === nums[derecha + 1]
                ) {
                    derecha--;
                }

            } else if (suma < 0) {
                izquierda++;
            } else {
                derecha--;
            }
        }
    }

    return resultado;
};

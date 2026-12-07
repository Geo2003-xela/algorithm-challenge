
var search = function(nums, target) {
    let izquierda = 0;
    let derecha = nums.length - 1;

    while (izquierda <= derecha) {
        let medio = Math.floor((izquierda + derecha) / 2);

        if (nums[medio] === target) {
            return medio;
        }

        // Verificar si la mitad izquierda está ordenada
        if (nums[izquierda] <= nums[medio]) {

            if (
                nums[izquierda] <= target &&
                target < nums[medio]
            ) {
                derecha = medio - 1;
            } else {
                izquierda = medio + 1;
            }

        } else {
            // La mitad derecha está ordenada
            if (
                nums[medio] < target &&
                target <= nums[derecha]
            ) {
                izquierda = medio + 1;
            } else {
                derecha = medio - 1;
            }
        }
    }

    return -1;
};

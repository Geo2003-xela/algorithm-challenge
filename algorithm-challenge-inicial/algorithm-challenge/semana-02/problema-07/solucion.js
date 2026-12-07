
var productExceptSelf = function(nums) {
    let resultado = new Array(nums.length).fill(1);

    let izquierda = 1;

    for (let i = 0; i < nums.length; i++) {
        resultado[i] = izquierda;
        izquierda *= nums[i];
    }

    let derecha = 1;

    for (let i = nums.length - 1; i >= 0; i--) {
        resultado[i] *= derecha;
        derecha *= nums[i];
    }

    return resultado;
};

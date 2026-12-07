
var trap = function(height) {
    let izquierda = 0;
    let derecha = height.length - 1;

    let maxIzquierda = 0;
    let maxDerecha = 0;
    let agua = 0;

    while (izquierda < derecha) {
        if (height[izquierda] < height[derecha]) {

            if (height[izquierda] >= maxIzquierda) {
                maxIzquierda = height[izquierda];
            } else {
                agua += maxIzquierda - height[izquierda];
            }

            izquierda++;

        } else {

            if (height[derecha] >= maxDerecha) {
                maxDerecha = height[derecha];
            } else {
                agua += maxDerecha - height[derecha];
            }

            derecha--;
        }
    }

    return agua;
};

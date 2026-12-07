
var maxArea = function(height) {
    let izquierda = 0;
    let derecha = height.length - 1;
    let maxAgua = 0;

    while (izquierda < derecha) {
        let ancho = derecha - izquierda;

        let altura = Math.min(
            height[izquierda],
            height[derecha]
        );

        let area = ancho * altura;

        maxAgua = Math.max(maxAgua, area);

        if (height[izquierda] < height[derecha]) {
            izquierda++;
        } else {
            derecha--;
        }
    }

    return maxAgua;
};

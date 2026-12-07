# Problema 04: Container With Most Water

- **Número oficial de LeetCode:** 11
- **Dificultad:** Medium
- **Lenguaje:** JavaScript
- **Enlace:** https://leetcode.com/problems/container-with-most-water/

## 1. Comprensión del problema

El problema consiste en encontrar dos líneas verticales dentro de un arreglo de números que puedan formar un recipiente con la mayor capacidad posible para almacenar agua.

La entrada que recibe el algoritmo es un arreglo de números enteros positivos (`array`), donde cada número representa la altura de una línea vertical. El objetivo es seleccionar dos líneas que, junto con el eje horizontal, formen un recipiente con la mayor área posible.

El resultado que debe devolver el algoritmo es un número entero que representa la cantidad máxima de agua que se puede almacenar.

Por ejemplo, si recibimos `[1,8,6,2,5,4,8,3,7]`, el resultado esperado es `49`.

## 2. Estrategia de solución

Para resolver el problema se utilizó la estrategia **Two Pointers (dos punteros)**.

El algoritmo consiste en colocar dos punteros, uno al inicio del arreglo y otro al final. Después se calcula el área que se puede formar entre ambas posiciones, utilizando la menor de las dos alturas y la distancia que existe entre ellas.

Se utilizan las variables `izquierda` y `derecha` para controlar las posiciones de los dos punteros. También se utiliza `maxAgua` para almacenar la mayor área encontrada.

En cada iteración se calcula el ancho del recipiente, se identifica la menor altura mediante `Math.min()` y se multiplica por el ancho para obtener el área.

Después, se utiliza `Math.max()` para actualizar el área máxima. Finalmente, se mueve hacia el centro el puntero que tenga la menor altura, repitiendo el procedimiento hasta que ambos punteros se encuentren.

Se eligió esta estrategia porque permite encontrar el área máxima sin tener que comprobar todas las combinaciones posibles de líneas.

## 3. Complejidad temporal

- **Big O:** O(n).
- **Justificación:** El algoritmo utiliza un ciclo `while` en el que los dos punteros avanzan progresivamente hacia el centro del arreglo. En cada iteración se realiza una cantidad constante de operaciones. Por eso, el tiempo de ejecución aumenta de forma lineal según la cantidad de elementos.

## 4. Complejidad espacial

- **Big O:** O(1).
- **Justificación:** Se utilizan únicamente variables auxiliares para controlar las posiciones de los punteros, calcular las áreas y almacenar el resultado máximo. No se crean arreglos adicionales ni estructuras de datos cuyo tamaño dependa de la cantidad de elementos de entrada.

## 5. Casos relevantes

- **Caso normal:** Si la entrada es `[1,8,6,2,5,4,8,3,7]`, el algoritmo devuelve `49`, que representa el área máxima que se puede formar utilizando dos de las líneas del arreglo.
- **Caso límite:** Si la entrada es `[1,1]`, el algoritmo devuelve `1`, porque solamente existen dos líneas y forman un recipiente con un ancho de uno y una altura de uno.

## 6. Reflexión

La principal dificultad de este problema fue comprender por qué se debe mover el puntero que tiene la menor altura y no cambiar ambas posiciones al mismo tiempo.

Una decisión importante fue utilizar la técnica Two Pointers, porque permite reducir la cantidad de operaciones y encontrar el resultado sin necesidad de comparar todas las combinaciones posibles.

Con este ejercicio aprendí a trabajar con dos punteros, calcular áreas utilizando arreglos y comprender cómo una estrategia adecuada puede mejorar la eficiencia de un algoritmo.

## 7. Evidencias y trazabilidad

- **Resultado Accepted:** Pendiente de verificar.
- **Fecha y hora de Accepted (hora de Guatemala):** No disponible.
- **Fecha y hora del commit:** Pendiente.
- **Enlace permanente al commit:** Pendiente.

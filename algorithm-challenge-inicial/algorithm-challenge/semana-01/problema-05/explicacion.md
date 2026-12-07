# Problema 05: 3Sum

- **Número oficial de LeetCode:** 15
- **Dificultad:** Medium
- **Lenguaje:** JavaScript
- **Enlace:** https://leetcode.com/problems/3sum/

## 1. Comprensión del problema

El problema consiste en encontrar todas las combinaciones de tres números dentro de un arreglo de números enteros que, al sumarse, den como resultado cero.

La entrada que recibe el algoritmo es un arreglo de números enteros (`array`) y debe devolver todas las combinaciones de tres elementos diferentes en sus posiciones originales, sin repetir combinaciones.

Por ejemplo, si recibimos `[-1,0,1,2,-1,-4]`, el resultado esperado es `[[-1,-1,2],[-1,0,1]]`, porque ambas combinaciones suman cero.

## 2. Estrategia de solución

Para resolver el problema se utilizaron las estrategias **Sorting (ordenamiento)** y **Two Pointers (dos punteros)**.

El algoritmo comienza ordenando el arreglo de menor a mayor utilizando `sort()`. Después, se utiliza un ciclo `for` para seleccionar el primer número de cada posible combinación.

Se utilizan dos punteros, llamados `izquierda` y `derecha`, para buscar los otros dos números que completen la suma cero.

En cada iteración se suman los tres números. Si el resultado es cero, se guarda la combinación utilizando `push()`. Si la suma es menor que cero, se mueve el puntero izquierdo hacia la derecha. Si la suma es mayor que cero, se mueve el puntero derecho hacia la izquierda.

También se agregaron condiciones para evitar números y combinaciones repetidas, garantizando que cada resultado aparezca una sola vez.

Se eligió esta estrategia porque permite reducir la cantidad de combinaciones que se deben revisar y resolver el problema de manera más eficiente que utilizando tres ciclos anidados.

## 3. Complejidad temporal

- **Big O:** O(n²).
- **Justificación:** Primero se ordena el arreglo y después se utiliza un ciclo `for` que recorre sus elementos. Dentro de este ciclo, los dos punteros avanzan progresivamente hasta encontrarse. Por eso, el recorrido tiene una complejidad cuadrática.

## 4. Complejidad espacial

- **Big O:** O(1) de espacio auxiliar, sin contar el espacio utilizado por el ordenamiento ni el arreglo de resultados.
- **Justificación:** Se utilizan variables para controlar los índices y calcular las sumas. No se crean estructuras auxiliares adicionales cuyo tamaño dependa de la entrada, aunque el arreglo `resultado` sí puede crecer según la cantidad de combinaciones encontradas.

## 5. Casos relevantes

- **Caso normal:** Si la entrada es `[-1,0,1,2,-1,-4]`, el algoritmo devuelve `[[-1,-1,2],[-1,0,1]]`, porque ambas combinaciones suman cero.
- **Caso límite:** Si la entrada es `[0,0,0]`, el algoritmo devuelve `[[0,0,0]]`, porque existe una sola combinación válida. Si la entrada es `[1,2,-2]`, devuelve `[]`, porque no existen tres números que sumen cero.

## 6. Reflexión

La principal dificultad de este problema fue comprender cómo encontrar tres números que sumen cero sin repetir las mismas combinaciones.

Una decisión importante fue ordenar primero el arreglo y utilizar dos punteros para buscar los números restantes. También fue necesario agregar condiciones para evitar resultados duplicados.

Con este ejercicio aprendí a combinar las técnicas de ordenamiento y Two Pointers, trabajar con arreglos y mejorar la eficiencia de una solución evitando utilizar tres ciclos anidados.

## 7. Evidencias y trazabilidad

- **Resultado Accepted:** Accepted
- **Fecha y hora de Accepted:** 05/12 1:48
- **Fecha y hora del commit:** 
- **Enlace permanente al commit:** 

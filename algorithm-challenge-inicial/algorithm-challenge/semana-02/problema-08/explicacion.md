# Problema 08: Top K Frequent Elements

- **Número oficial de LeetCode:** 347
- **Dificultad:** Medium
- **Lenguaje:** JavaScript
- **Enlace:** https://leetcode.com/problems/top-k-frequent-elements/

## 1. Comprensión del problema

El problema consiste en encontrar los `k` números que aparecen con mayor frecuencia dentro de un arreglo de números enteros.

La entrada que recibe el algoritmo está formada por un arreglo de números enteros (`array`) y un número entero `k`, que indica cuántos de los elementos más frecuentes debemos devolver.

El resultado debe ser un arreglo que contenga los `k` números que aparecen más veces en el arreglo original.

Por ejemplo, si recibimos `[1,1,1,2,2,3]` y `k = 2`, el resultado esperado es `[1,2]`, porque el número 1 aparece tres veces y el número 2 aparece dos veces.

## 2. Estrategia de solución

Para resolver el problema se utilizaron las estrategias **Hash Map (tabla hash)** y **Bucket Sort (ordenamiento por grupos de frecuencia)**.

El algoritmo comienza creando un Map para contar cuántas veces aparece cada número dentro del arreglo. Se utiliza un ciclo `for...of` para recorrer los elementos y actualizar su frecuencia mediante `get()` y `set()`.

Después, se crea un arreglo llamado `grupos`, donde cada posición representa una cantidad de apariciones. Los números se colocan en la posición correspondiente según su frecuencia.

Posteriormente, se recorren los grupos desde la frecuencia más alta hasta la más baja. Cada número encontrado se agrega al arreglo `resultado` utilizando `push()`.

Cuando la cantidad de elementos encontrados es igual al valor de `k`, el algoritmo devuelve el resultado.

Se eligió esta estrategia porque permite agrupar los números según su frecuencia y encontrar los elementos más repetidos sin necesidad de ordenar todos los números del arreglo.

## 3. Complejidad temporal

- **Big O:** O(n).
- **Justificación:** El algoritmo recorre el arreglo original para contar las frecuencias, después agrupa los números según sus apariciones y finalmente recorre los grupos para encontrar los elementos más frecuentes. Estos procedimientos requieren un tiempo proporcional a la cantidad de elementos del arreglo.

## 4. Complejidad espacial

- **Big O:** O(n).
- **Justificación:** Se utiliza un Map para almacenar los números y sus frecuencias, además de un arreglo de grupos para organizar los elementos según sus apariciones. El espacio utilizado depende de la cantidad de elementos del arreglo original.

## 5. Casos relevantes

- **Caso normal:** Si la entrada es `[1,1,1,2,2,3]` y `k = 2`, el algoritmo devuelve `[1,2]`, porque son los dos números que aparecen con mayor frecuencia.
- **Caso límite:** Si la entrada es `[1]` y `k = 1`, el algoritmo devuelve `[1]`, porque solamente existe un elemento. Otro caso importante es `[1,2,2,3,3,3]` con `k = 1`, donde devuelve `[3]`, porque es el número que aparece más veces.

## 6. Reflexión

La principal dificultad de este problema fue comprender cómo identificar los números que aparecen con mayor frecuencia sin tener que ordenar todos los elementos del arreglo.

Una decisión importante fue utilizar un Map para contar las apariciones y Bucket Sort para organizar los números según su frecuencia.

Con este ejercicio aprendí a utilizar estructuras de datos para contar y organizar información, trabajar con arreglos y comprender cómo se pueden resolver problemas de frecuencia de manera eficiente utilizando diferentes técnicas de programación.

## 7. Evidencias y trazabilidad

- **Resultado Accepted:** Accepted.
- **Fecha y hora de Accepted:** 06/12 8:45
- **Fecha y hora del commit:** 
- **Enlace permanente al commit:** 
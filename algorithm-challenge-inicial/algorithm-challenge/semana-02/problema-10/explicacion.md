# Problema 10: Search in Rotated Sorted Array

- **Número oficial de LeetCode:** 33
- **Dificultad:** Medium
- **Lenguaje:** JavaScript
- **Enlace:** https://leetcode.com/problems/search-in-rotated-sorted-array/

## 1. Comprensión del problema

El problema consiste en buscar un número específico dentro de un arreglo que originalmente estaba ordenado de menor a mayor, pero que fue rotado en alguna posición.

Se recibe el arreglo y un número llamado `target`. El objetivo es devolver el índice donde se encuentra ese número. Si el número no existe dentro del arreglo, se debe devolver `-1`.

Por ejemplo, si se recibe `nums = [4,5,6,7,0,1,2]` y `target = 0`, el resultado esperado es `4`, porque el número cero se encuentra en la posición cuatro.

## 2. Estrategia de solución

Para resolver el problema se utiliza la técnica de búsqueda binaria (*Binary Search*). Esta técnica permite reducir el espacio de búsqueda a la mitad en cada iteración.

Primero se establecen dos punteros, uno al inicio y otro al final del arreglo. Después se calcula la posición central y se comprueba si el número encontrado es igual al objetivo.

Si no coincide, se identifica cuál de las dos mitades del arreglo está ordenada. Luego se verifica si el objetivo se encuentra dentro del rango de esa mitad.

Si pertenece a ese rango, se continúa buscando en esa parte; de lo contrario, se descarta y se busca en la otra mitad.

Este procedimiento se repite hasta encontrar el número o hasta que los punteros se crucen. Si no se encuentra, se devuelve `-1`.

## 3. Complejidad temporal

- **Big O:** O(log n).
- **Justificación:** En cada iteración se descarta aproximadamente la mitad del espacio de búsqueda. Por esta razón, la cantidad de operaciones aumenta de manera logarítmica según el tamaño del arreglo.

## 4. Complejidad espacial

- **Big O:** O(1).
- **Justificación:** Se utilizan únicamente variables para controlar los límites de búsqueda y calcular la posición central. No se crean arreglos ni estructuras adicionales que dependan del tamaño de la entrada.

## 5. Casos relevantes

- **Caso normal:** `nums = [4,5,6,7,0,1,2]`, `target = 0`. El resultado es `4`, porque el objetivo se encuentra en el índice cuatro.
- **Caso límite:** `nums = [1]`, `target = 0`. El resultado es `-1`, porque el número buscado no existe en el arreglo.

## 6. Reflexión

Este problema fue interesante porque el arreglo está parcialmente desordenado debido a la rotación, por lo que no se puede aplicar la búsqueda binaria tradicional directamente sin realizar algunas comprobaciones.

Aprendí a identificar qué mitad del arreglo permanece ordenada y a utilizar esa información para reducir el espacio de búsqueda. También comprendí la importancia de la búsqueda binaria para resolver problemas de manera eficiente, evitando recorrer todos los elementos.

## 7. Evidencias y trazabilidad

- **Resultado Accepted:** Accepted
- **Fecha y hora de Accepted:** 9:10 06/12
- **Fecha y hora del commit:** 
- **Enlace permanente al commit:** 
# Problema 01: Add Two Numbers

**Número de LeetCode:** 2  
**Dificultad:** Medium  
**Lenguaje:** JavaScript  
**Enlace:** https://leetcode.com/problems/add-two-numbers/

## 1. Comprensión del problema

El problema consiste en sumar dos números enteros no negativos que están representados mediante listas enlazadas. Cada nodo de la lista contiene un solo dígito y los dígitos están almacenados en orden inverso.

El objetivo es sumar ambos números y devolver el resultado también en forma de una lista enlazada, manteniendo el orden inverso de los dígitos.

Por ejemplo, si la primera lista representa el número 342 y la segunda representa el número 465, la suma es 807. Por lo tanto, la lista resultante será 7 → 0 → 8.

## 2. Estrategia de solución

Para resolver el problema, utilicé un recorrido de las dos listas enlazadas al mismo tiempo.

Primero, creé un nodo auxiliar llamado `dummy`, que facilita la construcción de la lista resultado. También utilicé una variable llamada `current` para indicar dónde agregar cada nuevo nodo y una variable `carry` para almacenar el acarreo de la suma.

Después, mediante un ciclo `while`, recorrí las listas y sumé los valores de sus nodos junto con el acarreo anterior.

Cuando alguna lista termina, el algoritmo continúa utilizando los valores restantes de la otra lista. Si queda un acarreo al finalizar, también se agrega a la lista resultado.

Finalmente, el algoritmo devuelve la lista enlazada que contiene la suma.

## 3. Complejidad temporal

**O(max(n, m))**

La complejidad temporal depende de la longitud de las dos listas enlazadas. El algoritmo recorre cada nodo una sola vez y realiza operaciones constantes durante cada iteración.

Por eso, el tiempo de ejecución es proporcional al tamaño de la lista más larga.

## 4. Complejidad espacial

**O(max(n, m))**

La solución crea una nueva lista enlazada para almacenar el resultado de la suma. En el peor caso, esta lista tendrá una cantidad de nodos proporcional a la longitud de la lista más larga.

Las variables auxiliares utilizadas ocupan espacio constante, pero la lista resultado requiere memoria adicional.

## 5. Casos relevantes

- **Caso normal:** sumar las listas [2, 4, 3] y [5, 6, 4], obteniendo [7, 0, 8].
- **Caso límite:** sumar dos listas que contienen únicamente el número cero, obteniendo una lista con un solo nodo que contiene 0.
- **Caso particular:** cuando la suma de dos dígitos produce un acarreo, este debe conservarse para la siguiente posición.

## 6. Reflexión

La principal dificultad de este problema fue comprender cómo representar los números mediante listas enlazadas y cómo manejar el acarreo durante la suma.

Aprendí que es posible realizar operaciones matemáticas directamente sobre las estructuras de datos, sin necesidad de convertir las listas en números enteros. También comprendí la utilidad de los nodos auxiliares para construir listas enlazadas de una manera más sencilla.

## 7. Evidencias y trazabilidad

- **Resultado en LeetCode:** Accepted
- **Fecha y hora de Accepted:** 05/12 12:30
- **Fecha y hora del commit:** 
- **SHA del commit:** 
- **Enlace permanente al commit:** 


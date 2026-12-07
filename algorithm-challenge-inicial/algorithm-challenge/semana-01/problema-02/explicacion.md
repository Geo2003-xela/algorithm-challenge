# Problema 02: Longest Substring Without Repeating Characters

**Número de LeetCode:** 3  
**Dificultad:** Medium  
**Lenguaje:** JavaScript  
**Enlace:** https://leetcode.com/problems/longest-substring-without-repeating-characters/

## 1. Comprensión del problema

El problema consiste en recibir una cadena de texto y encontrar la longitud de la secuencia más larga de caracteres consecutivos que no tenga caracteres repetidos.

El programa no necesita devolver la secuencia de texto, sino únicamente la cantidad de caracteres que contiene.

Por ejemplo, si recibimos la cadena "abcabcbb", el resultado es 3, porque la secuencia más larga sin caracteres repetidos puede ser "abc".

## 2. Estrategia de solución

Para resolver el problema utilicé una técnica llamada Sliding Window o ventana deslizante, junto con una estructura de datos Map de JavaScript.

Primero, definí dos variables llamadas `left` y `right`, que representan los límites de una ventana dentro de la cadena. También creé `maxLength` para guardar la longitud máxima encontrada y `lastSeen` para registrar la última posición en la que apareció cada carácter.

Después, utilicé un ciclo `for` para recorrer la cadena. En cada iteración, el programa comprueba si el carácter actual ya apareció dentro de la ventana.

Si encuentra un carácter repetido, mueve el límite izquierdo de la ventana para que no existan duplicados. Luego actualiza la posición del carácter en el Map y calcula la longitud de la ventana actual.

Finalmente, utiliza `Math.max()` para conservar la longitud más grande y devuelve ese resultado.

## 3. Complejidad temporal

**O(n)**

La complejidad temporal es lineal porque el algoritmo recorre la cadena una sola vez. Las operaciones principales de consulta y actualización en el Map tienen un costo promedio constante.

Por lo tanto, el tiempo de ejecución aumenta proporcionalmente al tamaño de la cadena.

## 4. Complejidad espacial

**O(min(n, k))**

El algoritmo utiliza un Map para almacenar los caracteres y sus últimas posiciones. La cantidad de elementos almacenados depende del número de caracteres distintos presentes en la cadena y del tamaño de esta.

Donde `n` representa la longitud de la cadena y `k` el tamaño del conjunto de caracteres posibles.

## 5. Casos relevantes

- **Caso normal:** si la entrada es "abcabcbb", el resultado es 3 porque la secuencia más larga sin repetir caracteres es "abc".
- **Caso límite:** si la entrada es una cadena vacía `""`, el resultado es 0.
- **Caso particular:** si la entrada es "bbbbb", el resultado es 1 porque todos los caracteres son iguales.
- **Otro caso:** si la entrada es "pwwkew", el resultado es 3 porque la secuencia más larga sin repetir caracteres tiene tres posiciones, como "wke".

## 6. Reflexión

La principal dificultad de este problema fue comprender cómo identificar los caracteres repetidos sin tener que comenzar a revisar la cadena desde cero cada vez.

Aprendí a utilizar la técnica Sliding Window para recorrer cadenas de manera más eficiente y también comprendí cómo utilizar Map para almacenar información sobre los caracteres y sus posiciones.

Este ejercicio me permitió comprender cómo optimizar un algoritmo para evitar recorridos innecesarios.

## 7. Evidencias y trazabilidad

- **Resultado en LeetCode:** Accepted
- **Captura:** evidencias/accepted.png
- **Fecha y hora de Accepted:** 05/12 12:50
- **Fecha y hora del commit:** 
- **SHA del commit:** 
- **Enlace permanente al commit:** 

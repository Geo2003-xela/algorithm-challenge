# Problema 06: Group Anagrams

- **Número oficial de LeetCode:** 49
- **Dificultad:** Medium
- **Lenguaje:** JavaScript
- **Enlace:** https://leetcode.com/problems/group-anagrams/

## 1. Comprensión del problema

El problema consiste en agrupar las palabras que contienen exactamente las mismas letras, aunque estén escritas en diferente orden. Estas palabras se conocen como anagramas.

La entrada que recibe el algoritmo es un arreglo de cadenas de texto (`array of strings`) y debe devolver un arreglo donde cada grupo contenga las palabras que sean anagramas entre sí.

Por ejemplo, si recibimos `["eat","tea","tan","ate","nat","bat"]`, el resultado esperado será `[["eat","tea","ate"],["tan","nat"],["bat"]]`, porque las palabras de cada grupo contienen las mismas letras.

## 2. Estrategia de solución

Para resolver el problema se utilizó la estructura de datos **Map (tabla hash)**.

El algoritmo consiste en recorrer cada palabra del arreglo y ordenar sus caracteres alfabéticamente para obtener una clave que permita identificar las palabras que contienen las mismas letras.

Se utiliza `split("")` para separar los caracteres, `sort()` para ordenarlos y `join("")` para unirlos nuevamente y formar la clave.

Después, se comprueba si la clave ya existe dentro del Map. Si no existe, se crea un nuevo grupo utilizando `set()`. Si ya existe, se agrega la palabra al grupo correspondiente mediante `push()`.

Finalmente, se utiliza `Array.from()` junto con `values()` para devolver todos los grupos de palabras encontrados.

Se eligió esta estrategia porque permite identificar fácilmente los anagramas mediante una clave común, evitando tener que comparar cada palabra con todas las demás.

## 3. Complejidad temporal

- **Big O:** O(n · k log k).
- **Justificación:** El algoritmo recorre todas las palabras del arreglo y ordena los caracteres de cada una para generar su clave. Si existen `n` palabras y cada una tiene una longitud máxima de `k`, ordenar cada palabra requiere O(k log k). Por eso, la complejidad temporal total es O(n · k log k).

## 4. Complejidad espacial

- **Big O:** O(n · k).
- **Justificación:** Se utiliza un Map para almacenar las claves y los grupos de palabras. El espacio utilizado depende de la cantidad de palabras y de los caracteres almacenados, incluyendo las claves generadas.

## 5. Casos relevantes

- **Caso normal:** Si la entrada es `["eat","tea","tan","ate","nat","bat"]`, el algoritmo devuelve `[["eat","tea","ate"],["tan","nat"],["bat"]]`, porque agrupa correctamente las palabras que contienen las mismas letras.
- **Caso límite:** Si la entrada es `[""]`, el algoritmo devuelve `[[""]]`, porque una cadena vacía también puede formar su propio grupo. Otro caso importante es `["a"]`, donde devuelve `[["a"]]`.

## 6. Reflexión

La principal dificultad de este problema fue comprender cómo identificar palabras que tienen las mismas letras, aunque su orden sea diferente.

Una decisión importante fue utilizar la estructura Map y ordenar los caracteres de cada palabra para generar una clave que permita reconocer los anagramas.

Con este ejercicio aprendí a utilizar estructuras de datos para organizar información, trabajar con métodos de cadenas de texto y comprender cómo una clave común permite agrupar elementos de manera eficiente.

## 7. Evidencias y trazabilidad

- **Resultado Accepted:** Accepted
- **Fecha y hora de Accepted:** 05/12 2:00
- **Fecha y hora del commit:** 
- **Enlace permanente al commit:** 
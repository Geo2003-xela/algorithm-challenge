# Problema 03: Longest Palindromic Substring

- **Número oficial de LeetCode:** 5
- **Dificultad:** Medium
- **Lenguaje:** JavaScript
- **Enlace:** https://leetcode.com/problems/longest-palindromic-substring/

## 1. Comprensión del problema

El problema consiste en encontrar la subcadena palíndroma más larga dentro de una cadena de texto. Un palíndromo es una palabra o secuencia de caracteres que se lee igual de izquierda a derecha que de derecha a izquierda.

La entrada que recibe el algoritmo es una cadena de texto (`string`) y debe devolver la subcadena palíndroma de mayor longitud.

Por ejemplo, si recibimos `"babad"`, podemos devolver `"bab"` o `"aba"`, porque ambas son respuestas válidas.

## 2. Estrategia de solución

Para resolver el problema se utilizó la estrategia **Expand Around Center (expandir desde el centro)**.

El algoritmo consiste en recorrer cada posición de la cadena y utilizarla como posible centro de un palíndromo. Se consideran dos posibilidades:

1. Palíndromos impares: tienen un carácter como centro, por ejemplo, `"racecar"`.
2. Palíndromos pares: tienen dos caracteres como centro, por ejemplo, `"abba"`.

Se creó una función llamada `expandir()` que compara los caracteres de ambos extremos y se desplaza hacia afuera mientras sean iguales.

Después, se utiliza `Math.max()` para identificar cuál de las dos expansiones produce el palíndromo más largo. Si se encuentra uno de mayor longitud, se actualizan las variables que guardan su posición inicial y su tamaño.

Finalmente, se utiliza `substring()` para devolver la subcadena encontrada.

Se eligió esta estrategia porque permite encontrar el palíndromo más largo sin tener que generar y comprobar todas las subcadenas posibles.

## 3. Complejidad temporal

- **Big O:** O(n²).
- **Justificación:** El algoritmo recorre cada carácter de la cadena y realiza expansiones hacia ambos lados. En el peor de los casos, cada expansión puede recorrer una parte considerable de la cadena. Por eso, el tiempo de ejecución aumenta de forma cuadrática según la cantidad de caracteres.

## 4. Complejidad espacial

- **Big O:** O(1).
- **Justificación:** Se utilizan variables auxiliares para guardar posiciones y longitudes, además de una función para realizar las comparaciones. No se crean estructuras de datos adicionales cuyo tamaño dependa de la longitud de la entrada.

## 5. Casos relevantes

- **Caso normal:** Si la entrada es `"babad"`, el algoritmo devuelve `"bab"` o `"aba"`, ya que ambas son las subcadenas palíndromas más largas.
- **Caso límite:** Si la entrada es `"a"`, devuelve `"a"`, porque una cadena de un solo carácter también es un palíndromo. Otro caso importante es `"ac"`, donde puede devolver `"a"` o `"c"`.

## 6. Reflexión

La principal dificultad de este problema fue comprender cómo encontrar palíndromos de diferentes longitudes, especialmente porque algunos tienen un carácter central y otros tienen dos.

Una decisión importante fue utilizar la técnica Expand Around Center, ya que permite comprobar ambas posibilidades desde cada posición de la cadena.

Con este ejercicio aprendí a trabajar mejor con cadenas de texto, utilizar funciones auxiliares y comprender cómo una estrategia adecuada puede ayudar a resolver problemas de programación de manera más eficiente.

## 7. Evidencias y trazabilidad

- **Resultado Accepted:** Accepted
- **Fecha y hora de Accepted:**05/12 1:20
- **Fecha y hora del commit :** 
- **Enlace permanente al commit:** 
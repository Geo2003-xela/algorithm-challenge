# Problema 07: Product of Array Except Self

- **Número oficial de LeetCode:** 238
- **Dificultad:** Medium
- **Lenguaje:** JavaScript
- **Enlace:** https://leetcode.com/problems/product-of-array-except-self/

## 1. Comprensión del problema

El problema consiste en crear un nuevo arreglo donde cada posición contenga el producto de todos los números del arreglo original, excepto el número que se encuentra en esa misma posición.

La entrada que recibe el algoritmo es un arreglo de números enteros (`array`) y debe devolver otro arreglo donde cada elemento sea el resultado de multiplicar todos los demás números, sin incluir el que ocupa esa posición.

Por ejemplo, si recibimos `[1,2,3,4]`, el resultado esperado es `[24,12,8,6]`, porque cada posición contiene el producto de los otros tres números.

Una condición importante del problema es que no se permite utilizar la operación de división y se debe resolver con una complejidad temporal O(n).

## 2. Estrategia de solución

Para resolver el problema se utilizó la estrategia **Prefix and Suffix Products (productos prefijos y sufijos)**.

El algoritmo consiste en realizar dos recorridos del arreglo. En el primero se calculan los productos de los números que se encuentran a la izquierda de cada posición. En el segundo se calculan los productos de los números que están a la derecha.

Se crea un arreglo llamado `resultado`, inicialmente lleno de unos, para almacenar los productos calculados.

Se utiliza la variable `izquierda` para guardar el producto acumulado de los elementos anteriores. Después, se recorre el arreglo de izquierda a derecha y se almacena ese producto en cada posición.

Posteriormente, se utiliza la variable `derecha` para guardar el producto acumulado de los elementos posteriores. Se recorre el arreglo de derecha a izquierda y se multiplica cada posición del resultado por ese producto.

Finalmente, se devuelve el arreglo con todos los productos calculados.

Se eligió esta estrategia porque permite resolver el problema sin utilizar división y sin necesidad de realizar ciclos anidados.

## 3. Complejidad temporal

- **Big O:** O(n).
- **Justificación:** El algoritmo realiza dos recorridos del arreglo. El primero avanza de izquierda a derecha y el segundo de derecha a izquierda. En cada recorrido se procesa cada elemento una sola vez, por lo que el tiempo de ejecución aumenta de forma lineal según la cantidad de elementos.

## 4. Complejidad espacial

- **Big O:** O(1) de espacio auxiliar, sin contar el arreglo de resultados.
- **Justificación:** Se utilizan únicamente las variables `izquierda` y `derecha` para almacenar los productos acumulados. No se crean estructuras auxiliares adicionales que dependan del tamaño de la entrada. El arreglo `resultado` es el espacio necesario para devolver la respuesta.

## 5. Casos relevantes

- **Caso normal:** Si la entrada es `[1,2,3,4]`, el algoritmo devuelve `[24,12,8,6]`, porque cada posición contiene el producto de todos los números excepto el que se encuentra en esa misma posición.
- **Caso límite:** Si la entrada es `[0,1,2,3]`, el algoritmo devuelve `[6,0,0,0]`, porque al multiplicar los elementos que contienen el número cero, los resultados correspondientes son cero. Otro caso importante es `[1,0]`, donde devuelve `[0,1]`.

## 6. Reflexión

La principal dificultad de este problema fue comprender cómo calcular el producto de todos los elementos excepto el que ocupa la posición actual, sin utilizar división.

Una decisión importante fue utilizar los productos prefijos y sufijos, ya que permiten separar los números que están a la izquierda y a la derecha de cada posición.

Con este ejercicio aprendí a realizar recorridos en diferentes direcciones, utilizar productos acumulados y comprender cómo se pueden resolver problemas de arreglos de manera eficiente sin utilizar operaciones adicionales innecesarias.

## 7. Evidencias y trazabilidad

- **Resultado Accepted:** Accepted
- **Fecha y hora de Accepted:** 06-12 8:30.
- **Fecha y hora del commit:** 
- **Enlace permanente al commit:** 
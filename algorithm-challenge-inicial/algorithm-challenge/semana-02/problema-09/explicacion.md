# Problema 09: Trapping Rain Water

- **Número oficial de LeetCode:** 42
- **Dificultad:** Hard
- **Lenguaje:** JavaScript
- **Enlace:** https://leetcode.com/problems/trapping-rain-water/

## 1. Comprensión del problema

El problema consiste en calcular cuánta agua puede quedar atrapada entre diferentes barras después de una lluvia. Cada número del arreglo representa la altura de una barra y todas tienen el mismo ancho.

El objetivo es encontrar la cantidad total de agua que puede almacenarse entre las barras.

Por ejemplo, si se recibe el arreglo `[0,1,0,2,1,0,1,3,2,1,2,1]`, el resultado esperado es `6`, porque se pueden almacenar seis unidades de agua.

## 2. Estrategia de solución

Para resolver el problema se utiliza la técnica de dos punteros (*Two Pointers*). Se coloca un puntero al inicio del arreglo y otro al final.

Se comparan las alturas de ambos extremos para determinar qué lado se debe procesar. También se guardan las alturas máximas encontradas desde la izquierda y desde la derecha.

Cuando la altura actual es menor que la altura máxima registrada de su lado, se calcula cuánta agua puede almacenar esa posición. Si no es menor, se actualiza la altura máxima.

Este procedimiento se repite mientras los dos punteros avanzan hacia el centro. Finalmente, se devuelve la cantidad total de agua acumulada.

## 3. Complejidad temporal

- **Big O:** O(n).
- **Justificación:** El algoritmo recorre el arreglo utilizando dos punteros que avanzan hacia el centro. Cada posición se procesa una cantidad limitada de veces, por lo que el tiempo de ejecución aumenta de manera proporcional al tamaño del arreglo.

## 4. Complejidad espacial

- **Big O:** O(1).
- **Justificación:** Se utilizan únicamente algunas variables para controlar los punteros, guardar las alturas máximas y acumular el agua. No se necesita crear otro arreglo ni una estructura adicional que dependa del tamaño de la entrada.

## 5. Casos relevantes

- **Caso normal:** `[0,1,0,2,1,0,1,3,2,1,2,1]`. El resultado es `6`, porque existen espacios entre las barras donde se puede acumular agua.
- **Caso límite:** `[1,2,3,4,5]`. El resultado es `0`, porque las barras aumentan de altura y no se forman espacios donde pueda quedar atrapada el agua.

## 6. Reflexión

Este problema fue un reto porque requiere comprender cómo se acumula el agua entre las barras y cómo identificar qué lado del arreglo se debe revisar primero. La técnica de dos punteros permite resolverlo sin necesidad de utilizar arreglos adicionales.

Con este ejercicio aprendí que es posible resolver problemas complejos de arreglos utilizando comparaciones y variables auxiliares, logrando una solución eficiente tanto en tiempo como en espacio.

## 7. Evidencias y trazabilidad

- **Resultado Accepted:** Accepted
- **Fecha y hora de Accepted:** 9:00 06/12
- **Fecha y hora del commit:** 
- **Enlace permanente al commit:** 
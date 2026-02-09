# 📘 Módulo 5 – Clases y Constructores en JavaScript

## 📌 Descripción del proyecto

Este proyecto corresponde al **Módulo 5: Clases y Objetos**, con énfasis en el uso de constructores en JavaScript.
La aplicación implementa dos ejercicios solicitados, desarrollados mediante **programación orientada a objetos**, **manipulación del DOM** y una **interfaz visual interactiva**.

Los ejercicios incluidos son:

- Ejercicio 2: Cronómetro

- Ejercicio 3: Sumatoria

## ⏱️ Ejercicio 2 – Cronómetro

### 📄 Descripción del Ejercicio 2

Se define una clase `Cronometro` que permite medir el tiempo transcurrido desde la creación del objeto, utilizando como referencia la hora inicial registrada en el constructor.

### ⚙️ Funcionalidades del Ejercicio 2

- Al crear el objeto:

  - Se registra automáticamente el tiempo inicial.

- Botón **“Mostrar tiempo”**:

  - Muestra los minutos, segundos y centésimas transcurridas.

  - Habilita las opciones de interacción posteriores.

- Botón **“Reiniciar”**:

  - Reinicia el cronómetro a cero.

  - Detiene cualquier actualización automática activa.

  - Limpia el historial de registros.

- **Checkbox de actualización automática**:

  - Permite actualizar el tiempo automáticamente cada 100 ms.

  - Puede activarse y desactivarse libremente.

  - La actualización automática no interfiere con la consulta manual.

- **Historial de consultas**:

  - Registra tanto consultas manuales como automáticas.

  - Muestra la hora de cada registro.

  - Se reinicia al presionar el botón “Reiniciar”.

### 🛠️ Mejoras implementadas del Ejercicio 2

- Mensaje de bienvenida mediante **SweetAlert2**, explicando el uso de la aplicación.

- Control del estado de botones y checkbox para evitar comportamientos incorrectos.

- Registro visual del historial de consultas del cronómetro.

- Separación clara entre la lógica del cronómetro y la manipulación del DOM.

- Mejora de la experiencia de usuario mediante retroalimentación visual.

## 🧮 Ejercicio 3 – Sumatoria

### 📄 Descripción del Ejercicio 3

Se define una clase `Sumatoria` cuyo constructor recibe un número base aleatorio entre 1 y 10, el cual sirve como punto de partida para los cálculos.

### ⚙️ Funcionalidades del Ejercicio 3

- El **constructor**:

  - Guarda el número base inicial.

  - Inicializa el contador de cálculos.

- Botón **“Calcular sumatoria”**:

  - Calcula la sumatoria desde 1 hasta el número actual.

  - Muestra el resultado en pantalla.

  - Incrementa el número para el siguiente cálculo.

  - Registra la operación en el historial.

- Botón **“Nuevo número base”**:

  - Genera un nuevo número base aleatorio.

  - Reinicia el contador.

  - Limpia el historial de operaciones.

- Se muestra en **pantalla**:

  - Número base inicial.

  - Número actual.

  - Total de cálculos realizados.

  - Historial de resultados.

### 🎯 Mejoras implementadas en el Ejercicio 3

- Visualización del historial de operaciones con marca temporal.

- Reinicio completo del estado al generar una nueva base.

- Organización clara del código separando:

- Lógica de negocio (clases).

- Presentación y eventos del DOM.

- Interfaz más clara y ordenada para el usuario.

## 🧰 Tecnologías utilizadas

- HTML5

- CSS3

- JavaScript (ES6)

- SweetAlert2

## ▶️ Uso de la aplicación

1. Abrir el archivo index.html en el navegador.

2. Leer el mensaje de bienvenida.

3. Utilizar los botones para interactuar con el cronómetro y la sumatoria.

📌 No es necesario ingresar datos manualmente.

## ✨ Nota

Se incorporaron mejoras visuales y funcionales respecto al enunciado original, manteniendo el correcto funcionamiento de la aplicación.

💖 Proyecto con fines educativos.

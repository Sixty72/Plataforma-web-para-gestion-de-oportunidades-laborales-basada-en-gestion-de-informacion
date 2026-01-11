# Plataforma-web-para-gestion-de-oportunidades-laborales-basada-en-gestion-de-informacion
Plataforma Web para la Gestión de Oportunidades Laborales
Introducción

Actualmente, muchas actividades se organizan a través de plataformas digitales, incluyendo el ámbito laboral. Las plataformas web se utilizan para publicar ofertas, registrar postulaciones y mantener la comunicación entre empleadores y personas que buscan empleo. Desde el enfoque de los Sistemas de Información, un sistema no solo almacena datos, sino que organiza procesos, usuarios y reglas para que la información apoye decisiones y acciones.

Diversos estudios muestran la aplicación de plataformas web en distintos contextos, destacando la importancia de interfaces accesibles, usabilidad, calidad de datos y seguridad. En el campo laboral, además de la publicación de ofertas, resulta relevante mejorar la búsqueda, el filtrado y el encaje entre perfiles y vacantes, considerando también el impacto social del diseño de estas plataformas.

Objetivo

Diseñar, desarrollar y evaluar una plataforma web modular para la gestión de oportunidades laborales, basada en principios de Sistemas de Información, que permita registrar usuarios, publicar ofertas y administrar postulaciones, priorizando la usabilidad, la calidad de los datos y la seguridad.

Metodología
Tipo, enfoque, alcance y diseño

La investigación fue de tipo aplicada, ya que se construyó una plataforma web funcional, y descriptiva, debido a que se describió su funcionamiento y se evaluó su desempeño mediante métricas simples. El enfoque fue cuantitativo, con apoyo cualitativo breve a través de comentarios de usuarios.

El diseño fue no experimental y transversal, dado que los datos se recolectaron en una única etapa de prueba con usuarios.

Procedimiento general

El desarrollo se realizó de forma incremental, siguiendo una lógica de prototipo y una estructura modular. El procedimiento incluyó las siguientes etapas:

Levantamiento de requerimientos: definición de roles (empleador, postulante y administrador) y de los procesos principales del sistema.

Diseño del sistema: definición de la arquitectura modular, el modelo de datos y las pantallas principales.

Implementación: desarrollo con tecnologías web estándar y persistencia mediante almacenamiento local, aplicando criterios básicos de seguridad.

Evaluación: realización de pruebas de tareas y aplicación de una encuesta de usabilidad.

Arquitectura propuesta

La plataforma se organizó como un sistema con entradas, procesos y salidas:

Entradas: datos de usuarios, ofertas y postulaciones.

Procesos: validación, registro, búsqueda, filtrado, postulación y gestión de estados.

Salidas: listados, notificaciones, historial y paneles por rol.

Módulos principales

M1. Gestión de usuarios: registro, inicio de sesión y perfil.

M2. Gestión de ofertas: publicación, edición y cierre de ofertas laborales.

M3. Gestión de postulaciones: postulación, revisión y cambio de estado.

M4. Búsqueda y filtrado: filtrado por categoría, ubicación y tipo.

M5. Panel de administración: control básico y reportes simples.

Persistencia y calidad de datos

Se utilizó almacenamiento local (estructuras tipo JSON) para la persistencia de la información. Para asegurar la calidad de los datos, se implementaron reglas de validación, tales como:

No permitir ofertas sin título y descripción.

Impedir postulaciones duplicadas a una misma oferta.

Validar correo electrónico y contraseña antes de guardar la información.

Consideraciones de seguridad

El prototipo incluyó prácticas básicas de seguridad, entre ellas:

Validación de entradas.

Control de sesiones.

Restricciones por rol.

Manejo controlado de mensajes de error.

Elemento opcional: recomendación de ofertas

Como mejora, se planteó un ranking simple de ofertas utilizando similitud entre el texto del perfil del usuario (habilidades) y la descripción de las ofertas, basado en técnicas de similitud semántica.

Evaluación

La evaluación se realizó con una muestra no probabilística por conveniencia, compuesta por buscadores de empleo, empleadores y un usuario administrador. Se evaluaron las siguientes variables:

Usabilidad: puntaje de cuestionario y tasa de éxito por tarea.

Eficiencia: tiempo promedio por tarea y cantidad de errores.

Calidad de datos: porcentaje de registros rechazados por validación y consistencia de estados.

Percepción de utilidad: escala Likert breve.

Resultados

Se implementaron los módulos principales planificados, incluyendo:

Registro e inicio de sesión de usuarios por rol.

Creación, edición y cierre de ofertas laborales.

Gestión de postulaciones y control de estados.

Búsqueda y filtrado por categoría y palabras clave.

Vista de administración con acciones básicas.

# Backlog de mi-portafolio

Este archivo es el **plan** del proyecto. Cada historia de usuario (HU) de aquí
se convierte en un **issue** en GitHub, se pone en el **tablero** de GitHub
Projects y se cierra con un **commit** que diga `closes #número`.

Formato de cada criterio de aceptación:

> `- [ ] Dado <contexto>, cuando <acción>, entonces <resultado esperado>.`

Cuando crees el issue en GitHub, escribe su número en la línea **Issue:**
(por ejemplo `**Issue:** #1`).

---

## HU-01 · Menú de navegación fijo ✅ (ejemplo resuelto)

**Historia:** Como visitante del portafolio, quiero un menú fijo en la parte superior, para ir a cualquier sección sin hacer scroll.

**Etiquetas:** historia, frontend, prioridad-alta · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que abro el portafolio, cuando miro la parte superior, entonces veo un menú con enlaces a "Sobre mí", "Proyectos" y "Contacto".
- [ ] Dado que estoy en la parte de arriba, cuando hago clic en "Proyectos", entonces la página baja hasta la sección de proyectos.
- [ ] Dado que hice scroll hasta el final, cuando miro la parte superior de la pantalla, entonces el menú sigue visible.

**Issue:** #1

---

## HU-02 · Sección de habilidades ✅ (ejemplo resuelto)

**Historia:** Como reclutador, quiero ver las habilidades técnicas del aprendiz en una lista, para evaluar rápidamente si su perfil encaja con la vacante.

**Etiquetas:** historia, frontend · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que abro el portafolio, cuando llego a la sección "Habilidades", entonces veo al menos 6 habilidades técnicas.
- [ ] Dado que estoy en la sección "Habilidades", cuando la leo, entonces las habilidades están agrupadas en "Frontend" y "Herramientas".
- [ ] Dado que estoy en el menú, cuando hago clic en "Habilidades", entonces la página baja hasta esa sección.

**Issue:** #2

---

## HU-03 · Pie de página con redes

**Historia:** Como visitante, quiero un pie de página con el año y los enlaces a las redes del aprendiz, para contactarlo desde cualquier parte de la página.

**Etiquetas:** historia, frontend · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que estoy en la parte inferior del portafolio, cuando miro el pie de página, entonces veo el año actual y el nombre del aprendiz.
- [ ] Dado que reviso el pie de página, cuando veo los enlaces, entonces encuentro el perfil de GitHub y el enlace a la sección Contacto.
- [ ] Dado que hago clic en el enlace de GitHub, cuando se abre la página, entonces el perfil se abre en otra pestaña.

**Issue:** #3

---

## HU-04 · Enlace al repositorio en cada proyecto

**Historia:** Como reclutador, quiero que cada tarjeta de proyecto tenga un enlace a su repositorio en GitHub, para revisar el código que escribió el aprendiz.

**Etiquetas:** historia, frontend · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que estoy en la sección de proyectos, cuando reviso una tarjeta, entonces veo un enlace al repositorio en GitHub.
- [ ] Dado que veo el enlace al repositorio, cuando leo su texto, entonces encuentro las palabras "Ver código".
- [ ] Dado que hago clic en "Ver código", cuando se abre el enlace, entonces el repositorio aparece en una pestaña nueva.

**Issue:** #4

---

## HU-05 · Portafolio adaptable al celular

**Historia:** Como visitante que usa el celular, quiero que el portafolio se vea bien en pantallas pequeñas, para leerlo sin hacer zoom ni scroll horizontal.

**Etiquetas:** historia, frontend, prioridad-alta · **Estimación:** M

**Criterios de aceptación:**

- [ ] Dado que abro el portafolio en una pantalla menor de 600 píxeles, cuando veo las tarjetas de proyectos, entonces aparecen una debajo de otra.
- [ ] Dado que abro el portafolio desde un celular, cuando leo el contenido, entonces puedo hacerlo sin necesidad de hacer zoom.
- [ ] Dado que navego por el portafolio en una pantalla pequeña, cuando recorro la página, entonces no aparece desplazamiento horizontal.

**Issue:** #5

---

## HU-06 · Copiar el enlace del portafolio

**Historia:** Como visitante, quiero copiar el enlace del portafolio desde Contacto, para compartirlo con otra persona.

**Etiquetas:** historia, frontend, prioridad-baja · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que estoy en Contacto, cuando reviso la sección, entonces encuentro el botón «Copiar enlace».
- [ ] Dado que el navegador permite copiar, cuando pulso «Copiar enlace», entonces aparece una confirmación.
- [ ] Dado que acabo de copiar el enlace, cuando lo pego en otra aplicación, entonces obtengo la URL pública del repositorio.

**Issue:** #6

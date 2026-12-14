# Pídele textos a un asistente

Un asistente como ChatGPT, Claude o Gemini escribe por ti si le explicas bien qué quieres. Aquí tienes esas explicaciones ya hechas con los datos de {{businessName}}: copias una, la pegas en el asistente y cambias solo lo que está entre corchetes.

Lee siempre el resultado antes de publicarlo. El asistente puede inventar un precio o un dato; tú conoces tu negocio.

## Primero: preséntale tu negocio

Pega esto al empezar cada conversación. Así el asistente sabe para quién escribe.

```
Vas a ayudarme con los textos de mi negocio.

Negocio: {{businessName}}, {{businessType}}.
Qué hacemos: {{description}}
Dónde estamos: {{location}}
Horario: {{hours}}
Cómo se paga: {{paymentMethods}}
Entregas: {{delivery}}

Lo que vendemos:
{{#products}}
- {{name}} ({{price}}): {{description}}
{{/products}}

Cómo hablamos: {{tone}}. Frases cortas, sin palabras rebuscadas y tratando al cliente de tú.

No inventes precios, productos ni promociones que no estén en esta lista. Si te falta un dato, pregúntamelo.
```

## Describir un producto

```
Escribe la descripción de [producto] para ponerla en mi página y en mi catálogo de WhatsApp. Máximo tres frases: qué es, para quién es y por qué elegirlo. Termina con el precio.
```

## Publicación para redes

```
Escribe tres opciones de publicación para Instagram y Facebook sobre [producto o novedad]. Cada una con un texto de dos o tres frases y una frase final que invite a escribirnos por WhatsApp. Sin etiquetas con # al final.
```

## Anunciar una promoción

```
Tengo esta promoción: [qué ofreces, a qué precio y hasta cuándo]. Escribe el anuncio en dos versiones: una corta para un estado de WhatsApp y otra para una publicación. Di con claridad hasta qué fecha vale y cómo pedirla.
```

## Contestar una buena opinión

```
Un cliente dejó esta opinión: "[pega la opinión]". Escribe una respuesta breve que agradezca, mencione algo de lo que dijo y lo invite a volver.
```

## Contestar una queja

```
Un cliente dejó esta queja: "[pega la queja]". Escribe una respuesta tranquila y breve: reconoce la molestia, no discutas, explica qué vamos a hacer y pídele que nos escriba por WhatsApp para resolverlo.
```

## Avisar un cambio

```
Tengo que avisar esto a mis clientes: [cambio de horario, día cerrado, precio nuevo]. Escribe un aviso corto y claro para el estado de WhatsApp y para redes.
```

## Preguntas que se repiten

```
Estas son las preguntas que más me hacen: [escribe tres o cuatro]. Escribe una respuesta corta para cada una, con los datos de mi negocio, lista para copiar en WhatsApp.
```

## Ideas cuando no sabes qué publicar

```
Dame diez ideas de publicaciones para las próximas dos semanas. Que se puedan hacer con fotos tomadas con el teléfono en el negocio, y di en una línea qué foto necesito para cada una.
```

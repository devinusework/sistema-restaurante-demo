# Brasa · demo pública

[Abrir Brasa](https://devinusework.github.io/sistema-restaurante-demo/) · [Vista cliente (demo)](https://devinusework.github.io/sistema-restaurante-demo/#/demo/cliente)

Demostración gratuita y estática de un sistema para restaurantes. No requiere instalar nada ni crear una cuenta para ver la página. **No es un sistema de producción**: los datos de muestra se guardan sólo en el navegador. Las pestañas del mismo navegador comparten datos; dos dispositivos o perfiles no comparten órdenes, aunque ambos abran el mismo QR. Los cobros, el ticket fiscal y el inventario son simulados. No ingreses datos personales ni de pago.

| Vista | Usuario | PIN |
|---|---|---|
| Mesero | Mesero | 1428 |
| Cocina | Cocina | 2581 |
| Caja | Caja | 3619 |
| Gerencia | Gerencia | 4752 |
| Cliente individual | Sin usuario | 246810 |

Para el circuito conectado, abre cada rol en una pestaña distinta. En Mesero abre una mesa y elige **Mostrar QR → Abrir menú en otra pestaña**. Usa el PIN de esa mesa, no el PIN individual. Levanta una comanda, apruébala, prepárala, confirma la entrega y cobra. La mesa sólo queda libre después de confirmar salida y limpieza. **Reiniciar demo** borra los cambios locales.

Los archivos de este repositorio están listos para GitHub Pages. Si el enlace aún da 404, un administrador debe activar **Settings → Pages → Deploy from a branch → main → / (root) → Save**. Para una prueba de varios dispositivos sincronizados se requiere un servidor, que esta versión no incluye.

# Libro de Heroes

Creador de follas de personaxe de rol (D&D 5e, Pathfinder 2e, A chamada de Cthulhu, Aquelarre) nun só ficheiro HTML, en galego, pensado para xogar con iPad e móbil. Con dados, mesa do máster, mapas, biblioteca de manuais e un creador de personaxes por capas que admite pezas debuxadas a man ou xeradas.

**Abrir a app:** `index.html` (ou a dirección de Vercel deste proxecto). **Publicar en Vercel:** `INSTALAR-EN-VERCEL.md`. **Nube opcional con Supabase:** `INSTALAR-SUPABASE.md` e `supabase-dnd.sql`.

| Carpeta | Contido |
|---|---|
| `index.html` | A app completa. Non necesita nada máis. |
| `docs/` | Guía do proxecto, guía para debuxantes, como pedir follas a ChatGPT, infografía. |
| `packs/` | Paquetes de pezas. `packs.json` lista os que a app trae soa a primeira vez que se abre na web. |
| `plantillas/` | Plantillas PSD e PNG para debuxar pezas en Procreate ou similares. |
| `ferramentas/` | Banco de probas do debuxo automático. |

- Os datos gárdanse no navegador de cada dispositivo. Para pasar personaxes: Menú → Exportar ficheiro de copia.
- Ao cambiar de sitio a app (do ficheiro á web), o navegador tráaa como nova: exporta antes e importa despois.
- Sen conexión funciona todo agás o visor de PDF e os códigos QR, que se cargan de Internet a primeira vez.
- Regras e compendio baseados no SRD 5.2 de Wizards of the Coast (CC BY 4.0).

## Arte e creador de heroes
Todo o apartado gráfico está feito con código, sen imaxes que haxa que subir. Cada heroe é unha miniatura esculpida e pintada: o retrato e a figura enteira saen da mesma peza. Hai 15 especies, 12 profesións, 9 tipos de pel e tres acabados (miniatura pintada, cómic e gravado). Ábrese tocando o retrato ou a figura, ou directamente en `/?retrato`.

- `src/pel.css`, `src/iconas.js`, `src/arte/`, `src/fontes/`: aspecto dos cinco temas.
- `src/figura/`: escultor (`nucleo`), pintor, cabeza, pelo, extras, corpo con roupa, armas e peana, fondos, e a interface (`editor.js`).
- `python3 src/montar.py` mete todo iso dentro de `index.html` (o único ficheiro que fai falta para usar a app).
- Na nube só viaxan o retrato e a receita do heroe; a figura enteira refaise en cada aparello.

Siluetas de [game-icons.net](https://game-icons.net) (CC BY 3.0). Tipografías EB Garamond, Cinzel e IM Fell (SIL OFL).

## Heroes, partidas e copia na nube
O botón co nome do heroe abre o moble dos libros: **Heroes** (cambiar, duplicar, volver atrás, papeleira), **Partidas** (o grupo en directo) e **A salvo** (clave, QR e copia nun ficheiro). Código en `src/nube.js`, base de datos en `supabase-dnd.sql` e explicación en `INSTALAR-SUPABASE.md`.

## Conducir unha partida
Quen crea a partida é o máster e ten cinco ferramentas (`src/conducir.js`): **Escena** (texto que ve o grupo, con escenas preparadas), **Pedir tirada** (con CD segreda; a iniciativa ordena soa o combate), **Dar e quitar** (vida, experiencia, ouro, obxectos, estados, mensaxes), **Segredos** (notas que non se mandan a ninguén) e **Comezar / Rematar** a sesión (reparte experiencia e escribe a crónica). O máster nunca escribe nas follas alleas: o xogador recibe un aviso e aplícao cun toque.

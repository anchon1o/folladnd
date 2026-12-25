# A nube do Libro de Heroes

Os heroes gárdanse sempre no aparello. Se quen usa a app toca «Poñer a salvo», cópianse tamén no proxecto de Supabase **cousas**, coas táboas `dnd_`.

## Como se activa
Abre Supabase → proxecto **cousas** → **SQL Editor** → pega todo o contido de `supabase-dnd.sql` → **Run**. Só fai falta unha vez. Pódese repetir sen perder nada.

Non hai que tocar a configuración de correo nin crear usuarios.

## Como funciona
- **Sen contas.** Cada libro ten unha clave de 16 letras e números. Quen a ten, ten o libro. En Supabase só se garda a pegada da clave, non a clave: se alguén a perde e non queda ningún aparello co libro aberto, non se pode recuperar.
- **Táboas pechadas.** Ninguén le nin escribe nelas directamente; só a través das funcións `dnd_…`.
- **Sen perder nada.** Se dous aparellos cambian o mesmo heroe, quedan as dúas follas. Gárdase unha versión cada media hora de xogo (as dez últimas) e a papeleira dura 60 días.
- **Partidas.** Un código de seis letras xunta o grupo. Os xogadores ven como van os inimigos (ferido, malferido…), non os seus PV.
- **Límites**, para non encher unha base compartida: 80 heroes e 12 MB por libro, 16 heroes por partida, e non se crean libros novos se as follas pasan de 150 MB en total.

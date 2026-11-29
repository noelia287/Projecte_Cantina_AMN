# Cantina · Grup AMN

Aplicació web per comprar productes de la cantina de l'institut, feta amb PHP pla, JavaScript i Sass.
Projecte intermodular (M0612 · M0613 · M0615) de Aaron, Marc i Noelia.

## Funcionalitats
- **Inici:** banner i ofertes del dia.
- **Compra:** productes segons la franja horària (esmorzar, dinar, berenar) i tiquet en directe.
- **Finalització:** resum, formulari amb validació i tiquet final. La comanda es guarda a `data/comandes.txt`.
- **Administració:** accés amb usuari i contrasenya, llista de tiquets i gestió de productes (afegir, editar, eliminar).
- **Condicions legals**, tema clar/fosc i disseny adaptat a escriptori, tablet i mòbil.

## Requisits
- XAMPP (Apache + PHP 8)
- Node.js i npm (només per compilar el CSS i el JS)

## Instal·lació
1. Clonar o copiar el projecte dins de `htdocs` de XAMPP (per exemple `/opt/lampp/htdocs/Projecte_Cantina_AMN`).
2. Instal·lar les dependències:
   ```bash
   cd frontend
   npm install
   ```
3. Donar permís d'escriptura a Apache sobre `data/` i `frontend/public/`.
4. Obrir `http://localhost/NOM_DE_LA_CARPETA/public/index.php`.

## Desenvolupament i producció
Al fitxer `config/config.php`:
- `MODE_DESENVOLUPAMENT = true`: cal tenir `npm run dev` en marxa (Vite a `localhost:5173`).
- `MODE_DESENVOLUPAMENT = false`: es fan servir els fitxers minificats de `frontend/dist/`.

| Comanda (dins de `frontend/`) | Què fa |
|---|---|
| `npm run dev` | Servidor de desenvolupament de Vite |
| `npm run build` | Compila i minifica el CSS i el JS a `dist/` |
| `npm run lint` | Revisa el JS amb ESLint |

## Estructura
```
config/       config.php (rutes, horaris, credencials)
data/         productes.json i comandes.txt
docs/         wireframes (escriptori, tablet i mòbil)
includes/     layout, header, footer, funcions PHP i components
public/       index, compra, finalitzacio, admin i condicions
frontend/     src/js, src/scss (patró 7-1), public (imatges) i dist
```

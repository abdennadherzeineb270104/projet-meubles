require('dotenv').config();
const mongoose = require('mongoose');
const Meuble = require('./models/Meuble');

const data = [
  // ---------- SALON ----------
  { nom: 'Canapé 3 places',      categorie: 'salon',   prix: 1800, stock: 8,  image: 'canape.jpg',        description: 'Canapé confortable en tissu gris.', disponible: true },
  { nom: 'Canapé d\'angle',      categorie: 'salon',   prix: 2900, stock: 4,  image: 'canape-angle.jpg',  description: 'Grand canapé d\'angle convertible, 5 places.', disponible: true },
  { nom: 'Fauteuil scandinave',  categorie: 'salon',   prix: 650,  stock: 12, image: 'fauteuil.jpg',      description: 'Fauteuil en bois clair et coussin beige.', disponible: true },
  { nom: 'Table basse ronde',    categorie: 'salon',   prix: 420,  stock: 6,  image: 'table-basse.jpg',   description: 'Table basse en chêne, diamètre 80 cm.', disponible: true },
  { nom: 'Meuble TV',            categorie: 'salon',   prix: 780,  stock: 2,  image: 'meuble-tv.jpg',     description: 'Meuble TV 180 cm avec 3 tiroirs.', disponible: true },
  { nom: 'Bibliothèque murale',  categorie: 'salon',   prix: 560,  stock: 0,  image: 'bibliotheque.jpg',  description: 'Bibliothèque 5 étagères en bois noir.', disponible: false },
  { nom: 'Pouf en velours',      categorie: 'salon',   prix: 190,  stock: 20, image: 'pouf.jpg',          description: 'Pouf rond en velours, vert émeraude.', disponible: true },

  // ---------- CHAMBRE ----------
  { nom: 'Lit double',           categorie: 'chambre', prix: 1400, stock: 0,  image: 'lit.jpg',           description: 'Lit 160x200 avec tête de lit.', disponible: false },
  { nom: 'Lit simple',           categorie: 'chambre', prix: 750,  stock: 9,  image: 'lit-simple.jpg',    description: 'Lit 90x190 avec sommier à lattes.', disponible: true },
  { nom: 'Armoire 3 portes',     categorie: 'chambre', prix: 1600, stock: 3,  image: 'armoire.jpg',       description: 'Armoire avec miroir, 3 portes battantes.', disponible: true },
  { nom: 'Table de chevet',      categorie: 'chambre', prix: 230,  stock: 15, image: 'chevet.jpg',        description: 'Table de chevet 2 tiroirs en bois blanc.', disponible: true },
  { nom: 'Commode 4 tiroirs',    categorie: 'chambre', prix: 890,  stock: 5,  image: 'commode.jpg',       description: 'Commode en pin massif, finition naturelle.', disponible: true },
  { nom: 'Coiffeuse avec miroir',categorie: 'chambre', prix: 640,  stock: 1,  image: 'coiffeuse.jpg',     description: 'Coiffeuse avec miroir et tabouret assorti.', disponible: true },

  // ---------- CUISINE ----------
  { nom: 'Table à manger',       categorie: 'cuisine', prix: 950,  stock: 3,  image: 'table.jpg',         description: 'Table en bois massif, 6 personnes.', disponible: true },
  { nom: 'Chaise de cuisine',    categorie: 'cuisine', prix: 140,  stock: 40, image: 'chaise.jpg',        description: 'Chaise empilable en bois et métal.', disponible: true },
  { nom: 'Tabouret de bar',      categorie: 'cuisine', prix: 180,  stock: 14, image: 'tabouret.jpg',      description: 'Tabouret réglable en hauteur, assise noire.', disponible: true },
  { nom: 'Buffet de cuisine',    categorie: 'cuisine', prix: 1100, stock: 4,  image: 'buffet.jpg',        description: 'Buffet 2 portes et 3 tiroirs, style rustique.', disponible: true },
  { nom: 'Îlot central',         categorie: 'cuisine', prix: 2100, stock: 0,  image: 'ilot.jpg',          description: 'Îlot de cuisine avec plan de travail en granit.', disponible: false },
  { nom: 'Desserte à roulettes', categorie: 'cuisine', prix: 310,  stock: 7,  image: 'desserte.jpg',      description: 'Desserte 3 niveaux avec roulettes.', disponible: true }
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Meuble.deleteMany({});
  await Meuble.insertMany(data);
  console.log(data.length + ' meubles insérés');
  process.exit();
});
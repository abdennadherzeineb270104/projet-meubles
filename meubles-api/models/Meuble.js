const mongoose = require('mongoose');  #creation  et exportation du modele meuble

const meubleSchema = new mongoose.Schema({
  nom:         { type: String, required: true, minlength: 3 },
  categorie:   { type: String, required: true },
  prix:        { type: Number, required: true, min: 1 },
  stock:       { type: Number, default: 0, min: 0 },
  image:       { type: String, default: '' },
  description: { type: String, default: '' },
  disponible:  { type: Boolean, default: true }
});

// MongoDB crée "_id" ; on l'envoie à Angular sous le nom "id"
meubleSchema.set('toJSON', {
  versionKey: false,
  transform: (_doc, ret) => { ret.id = ret._id; delete ret._id; }
});

module.exports = mongoose.model('Meuble', meubleSchema);
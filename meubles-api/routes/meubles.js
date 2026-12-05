const router = require('express').Router();
const Meuble = require('../models/Meuble');

// READ (liste + filtres) : GET /meubles?disponible=true&categorie=salon&nom_like=can
router.get('/', async (req, res) => {
  try {
    const filtre = {};
    if (req.query.disponible) filtre.disponible = req.query.disponible === 'true';
    if (req.query.categorie)  filtre.categorie = req.query.categorie;
    if (req.query.nom_like)   filtre.nom = { $regex: req.query.nom_like, $options: 'i' };
    res.json(await Meuble.find(filtre));
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// READ (un seul) : GET /meubles/:id
router.get('/:id', async (req, res) => {
  try {
    const m = await Meuble.findById(req.params.id);
    if (!m) return res.status(404).json({ message: 'Introuvable' });
    res.json(m);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

// CREATE : POST /meubles
router.post('/', async (req, res) => {
  try { res.status(201).json(await Meuble.create(req.body)); }
  catch (e) { res.status(400).json({ message: e.message }); }
});

// UPDATE : PUT /meubles/:id
router.put('/:id', async (req, res) => {
  try {
    const m = await Meuble.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!m) return res.status(404).json({ message: 'Introuvable' });
    res.json(m);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

// DELETE : DELETE /meubles/:id
router.delete('/:id', async (req, res) => {
  try { await Meuble.findByIdAndDelete(req.params.id); res.status(204).end(); }
  catch (e) { res.status(400).json({ message: e.message }); }
});

module.exports = router;
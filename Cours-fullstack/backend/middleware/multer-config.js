const multer = require('multer');
const MIME_TYPES = {
    'image/jpg': 'jpg',
    'image/jpeg': 'jpg',
    'image/png': 'png'
};

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
      callback(null, 'images');
    },
    filename: (req, file, callback) => {
       const name = file.originalname.split(' ').join('_');
       const extension = MIME_TYPES[file.mimetype];
       callback(null, name + Date.now() + '.' + extension);
    }
});

module.exports = multer({ storage: storage }).single('image');

// Ceci est le middleware multer-config.js pour la gestion des fichiers images dans l'application backend.
// Il permet de configurer multer pour stocker les fichiers images dans le dossier 'images' et de générer un nom unique pour chaque fichier.
// Le middleware est exporté pour être utilisé dans les routes nécessitant la gestion des fichiers images.
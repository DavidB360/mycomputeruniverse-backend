
var express = require('express');
var router = express.Router();

require('../models/connection');
const { checkBody } = require('../modules/checkBody');
const Article = require('../models/articles');

// new Article
router.post('/new', (req, res) => {

  // use module checkbody to detect empty fields
  if (!checkBody(req.body, ['name', 'price'])) {
    res.json({ result: false, error: 'Champ vide ou manquant' });
    return;
  }

  // funtion to apply optional value if present in request header or default value otherwise
  const getOptional = (field, defaultValue = "") => {
    return checkBody(req.body, [field]) ? req.body[field] : defaultValue;
  }

  // création nouvel article
  const newArticle = new Article ({
    name: req.body.name,
    pic: getOptional('pic', null),
    price: req.body.price,
    isAvailable: getOptional('isAvailable', false)
  });

  newArticle.save().then(newA => {
    if (newA) {
        res.json({result: true, event: `L'article ${newA.name} a été créée avec succès ! `, article: newA});
    } else {
        res.json({result: false, error: "Erreur, l'article n'a pas pu être créé."});
    }
  });            
});

// get all articles
router.get('/', (req, res) => {
  Article.find().then(data => {
    if (data) {
      res.json({ result: true, articles: data });
    } else {
      res.json({ result: false, error: "impossible de récupérer la liste des articles" });
    }
  });           
});

// get article by id
router.get('/articleid/:id', (req, res) => {
  Article.findOne({ _id: req.params.id }).then(data => {
    if (data) {
      res.json({ result: true, article: data });
    } else {
      res.json({ result: false, error: "Article non trouvé" });
    }
  })
});

// delete article by Id
router.delete('/delete/:id', (req, res) => {
  // l'élément à supprimer existe t-il dans la base de données ?
  Article.findOne({ _id: req.params.id }).then(articleData => {
    if (articleData === null) {
        res.json({ result: false, error: "Article à supprimer non identifié" });
    } else {
      // Suppression
      Article.deleteOne({ _id: req.params.id }).then(() => {
        // Vérification de la suppression
        Article.findOne({ _id: req.params.id }).then(data => {
          if (data) {
            res.json({ result: false, error: "Echec de la suppression" });
          } else {
            // envoi message succès
            res.json({ result: true, event: "Article supprimé" });
          }
        });
      });
    } 
  });
});

// update article
router.put('/update/:id', (req, res) => {

  // use module checkbody to detect empty fields
  if (!checkBody(req.body, ['name', 'price'])) {
    res.json({ result: false, error: 'Champ vide ou manquant' });
    return;
  }

  // l'élément à modifier existe t-il dans la base de données ?
  Article.findOne({ _id: req.params.id }).then(articleData => {
    if (articleData === null) {
        res.json({ result: false, error: "Article à modifier non identifié" });
    } else {            
      // Processus de modification
      Article.updateOne({ _id: req.params.id }, { $set: {
        name: req.body.name,
        price: req.body.price,
        isAvailable: req.body.isAvailable,
        pic: req.body.pic
      }}).then(() => {
        res.json({ result: true, event: `L'article ${articleData.name} a été modifié` });
      });
    }
  });
});

module.exports = router;
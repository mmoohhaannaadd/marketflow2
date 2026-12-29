// loads every *.routes.js file, so nobody has to edit this file
const fs = require('fs');
const router = require('express').Router();

fs.readdirSync(__dirname)
  .filter((file) => file.endsWith('.routes.js'))
  .forEach((file) => {
    const route = require(`./${file}`);
    router.use(route.path, route.router);
  });

module.exports = router;

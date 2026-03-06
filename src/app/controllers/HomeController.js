const { Items } = require("../models/model");
console.log("Items=", Items);

class HomeController {
  index(req, res) {
    Items.find({})
      .then((items) => {
        res.render("home", { items });
      })
      .catch((err) => {
        console.error(err);
        res.render("home", { items: [] });
      });

  }

  homepage(req, res){
    Items.find({})
      .then((items) => {
        res.render("homepage", { items });
      })
      .catch((err) => {
        console.error(err);
        res.render("homepage", { items: [] });
      });
  }
}

module.exports = new HomeController();

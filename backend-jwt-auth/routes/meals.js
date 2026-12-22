"use strict";

/** Routes for meals. */

const jsonschema = require("jsonschema");

const express = require("express");
const { BadRequestError } = require("../expressError");
const { ensureAdmin, ensureLoggedIn, ensureCorrectUserOrAdmin } = require("../middleware/auth");
const Meal = require("../models/meal");
const User = require("../models/user");
const Review = require("../models/review")
const mealNewSchema = require("../schemas/mealNew.json");
const mealUpdateSchema = require("../schemas/mealUpdate.json");
const mealSearchSchema = require("../schemas/mealSearch.json");

const router = express.Router({ mergeParams: true });


// POST / { meal } => { meal }
 


router.post("/", ensureLoggedIn, async function (req, res, next) {
  try {
    const validator = jsonschema.validate(req.body, mealNewSchema);
    if (!validator.valid) {
      const errs = validator.errors.map(e => e.stack);
      throw new BadRequestError(errs);
    }

    const meal = await Meal.create({...req.body, username: res.locals.user.username});
    return res.status(201).json({ meal });
  } catch (err) {
    return next(err);
  }
});

// GET / => allMeals
   

router.get("/",  async function (req, res, next) {
  const q = req.query;

  try {
    const validator = jsonschema.validate(q, mealSearchSchema);
    if (!validator.valid) {
      const errs = validator.errors.map(e => e.stack);
      throw new BadRequestError(errs);
    }

    const meals = await Meal.findAll(q);
    return res.json({ meals });
  } catch (err) {
    return next(err);
  }
});

// GET /[mealId] => { meal }


router.get("/:id",  async function (req, res, next) {
  try {
    const meals = await Meal.get(req.params.id);
    // const reviews = await Review.get(req.params.id);
   
    return res.json({ meals });


  } catch (err) {
    return next(err);
  }
});

//post reviews on meal id
router.post("/:id/reviews", ensureLoggedIn, async function(req, res, next) {
  try {
    const newReview = await Review.create({review: req.body.review, username: res.locals.user.username, meal_id: req.params.id})
    return res.json({ newReview })
  } catch(err) {
    return next(err);
  }
});

//get meals/:id/reviews
router.get("/:id/reviews", async function (req, res, next) {
  try {
    const review = await Review.get(req.params.id);
    // const meal = await Meal.get(req.params.id);

      // return res.json({ meal });
      return res.json({ review });

  } catch (err) {
    return next(err);
  }
});


//get meals/:id/reviews/:id
// router.get("/:id/reviews/:id", async function (req, res, next) {
//   try {
    // const review = await Review.get(req.params.id);
    // const meal = await Meal.get(req.params.id);

//       return res.json({ review });

//   } catch (err) {
//     return next(err);
//   }
// });

router.get("/:category", async function (req, res, next) {
  try {
    const meal = await Meal.getCat(req.params.category);
    return res.json({ meal });
  } catch (err) {
    return next(err);
  }
});

// PATCH /[mealId]  => { meal }


router.patch("/:id", ensureLoggedIn, async function (req, res, next) {
  try {
    const validator = jsonschema.validate(req.body, mealUpdateSchema);
    if (!validator.valid) {
      const errs = validator.errors.map(e => e.stack);
      throw new BadRequestError(errs);
    }

    const meal = await Meal.update(req.params.id, req.body, res.locals.user);
    return res.json({ meal });
  } catch (err) {
    return next(err);
  }
});


function setLike(liked) {
  return async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
        throw new BadRequestError("Invalid meal ID");
      }
      const { username } = res.locals.user;
      if (liked) await User.likeToMeal(username, id);
      else await User.unlikeMeal(username, id);
      return res.json({ mealId: id, liked });
    } catch (err) {
      return next(err);
    }
  };
}

router.put("/like/:id", ensureLoggedIn, setLike(true));
router.put("/unlike/:id", ensureLoggedIn, setLike(false));

// DELETE /  =>  { deleted: id }

router.delete("/:id", ensureLoggedIn, async function (req, res, next) {
  try {
    await Meal.remove(req.params.id, res.locals.user);
    return res.json({ deleted: +req.params.id });
  } catch (err) {
    return next(err);
  }
});


module.exports = router;

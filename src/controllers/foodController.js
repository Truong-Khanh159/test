import { Food, FoodCategory } from '../models/index.js';

class FoodController {
  async list(req, res) {
    const foods = await Food.findAll({ include: [FoodCategory] });
    res.json(foods);
  }

  async create(req, res) {
    const { food_name, category_id, category_name, calories, protein, carbs, fat } = req.body;
    if (!food_name) throw new Error('Food name is required');

    let category = null;
    if (category_id) {
      category = await FoodCategory.findByPk(category_id);
    }
    if (!category && category_name) {
      category = await FoodCategory.create({ category_name, description: 'Added via food creation' });
    }
    if (!category) throw new Error('Category not found. Provide category_id or category_name');

    const food = await Food.create({
      food_name,
      category_id: category.category_id,
      calories: calories || 0,
      protein: protein || 0,
      carbs: carbs || 0,
      fat: fat || 0,
    });
    res.status(201).json(food);
  }
}

export default new FoodController();

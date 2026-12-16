const Product = require('../models/product');

// Hard-coded query used while learning the Mongoose query API
const getAllProductsStatic = async (req, res) => {
  const products = await Product.find({ price: { $gt: 10 } })
    .sort('name')
    .select('name price');
  res.status(200).json({ products, nbHits: products.length });
};

const operatorMap = {
  '>': '$gt',
  '>=': '$gte',
  '=': '$eq',
  '<': '$lt',
  '<=': '$lte',
};
const numericFields = ['price', 'rating'];

const getAllProducts = async (req, res) => {
  const { featured, company, name, sort, fields, numericFilters } = req.query;
  const queryObject = {};

  if (featured) {
    queryObject.featured = featured === 'true';
  }
  if (company) {
    queryObject.company = company;
  }
  if (name) {
    // escape regex special characters so user input is matched literally
    const safeName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    queryObject.name = { $regex: safeName, $options: 'i' };
  }
  if (numericFilters) {
    // e.g. numericFilters=price>40,rating>=4  (longer operators first)
    const regEx = /\b(<=|>=|=|<|>)\b/g;
    const filters = numericFilters.replace(regEx, (match) => `-${operatorMap[match]}-`);
    filters.split(',').forEach((item) => {
      const [field, operator, value] = item.split('-');
      if (numericFields.includes(field) && operator && !Number.isNaN(Number(value))) {
        queryObject[field] = { ...queryObject[field], [operator]: Number(value) };
      }
    });
  }

  let result = Product.find(queryObject);

  // sort=name,-price
  result = result.sort(sort ? sort.split(',').join(' ') : 'createdAt');

  // fields=name,price
  if (fields) {
    result = result.select(fields.split(',').join(' '));
  }

  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);
  const skip = (page - 1) * limit;
  result = result.skip(skip).limit(limit);

  const products = await result;
  res.status(200).json({ products, nbHits: products.length });
};

module.exports = {
  getAllProducts,
  getAllProductsStatic,
};

import { getProductsCollection } from "../data/mongoClient.js";

export async function getAllProducts(req, res, next) {
  try {
    const products = await getProductsCollection()
      .find({ ownerId: req.authUser._id })
      .toArray();
    res.status(200).json({
      status: "success",
      results: products.length,
      requestedAt: req.requestTime,
      data: { products },
    });
  } catch (error) {
    next(error);
  }
}

export function getProduct(req, res) {
  res.status(200).json({
    status: "success",
    data: { product: req.product },
  });
}

export async function createProduct(req, res, next) {
  try {
    const products = getProductsCollection();

    const newProduct = {
      title: req.body.title,
      icon: req.body.icon,
      location: req.body.location,
      price: Number(req.body.price),
      description: req.body.description ?? "",
      inStock: req.body.inStock ?? true,
      ownerId: req.authUser._id,
    };
    const result = await products.insertOne(newProduct);
    const createProduct = await products.findOne({
      _id: result.insertedId,
    });

    res.status(201).json({
      status: "success",
      data: { product: createProduct },
    });
  } catch (error) {
    next(error);
  }
}

export async function updateProduct(req, res, next) {
  try {
    const editableFields = ["title", "icon", "location", "price", "description", "inStock"];
    const updates = Object.fromEntries(
      editableFields
        .filter((field) => req.body[field] !== undefined)
        .map((field) => [field, req.body[field]]),
    );
    if (updates.price !== undefined) {
      updates.price = Number(updates.price);
    }

    await getProductsCollection().updateOne(
      { _id: req.product._id, ownerId: req.authUser._id },
      { $set: updates },
    );

    const updatedProduct = await getProductsCollection().findOne({
      _id: req.product._id,
      ownerId: req.authUser._id,
    });
    res.status(200).json({
      status: "success",
      data: { product: updatedProduct },
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    await getProductsCollection().deleteOne({
      _id: req.product._id,
      ownerId: req.authUser._id,
    });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

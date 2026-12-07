import { ObjectId } from "mongodb";
import { getProductsCollection } from "../data/mongoClient.js";

export async function checkProductId(req, res, next) {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid product ID",
      });
    }
    const product = await getProductsCollection().findOne({
      _id: new ObjectId(id),
      ownerId: req.authUser._id,
    });

    if (!product) {
      return res.status(404).json({
        status: "fail",
        message: "Product not found",
      });
    }

    req.product = product;
    next();
  } catch (error) {
    next(error);
  }
}

export function validateProductBody(req, res, next) {
  const isCreate = req.method === "POST";
  const { title, location, price } = req.body;

  if (isCreate && (!title || !location || price === undefined)) {
    return res.status(400).json({
      status: "fail",
      message: "title, location, and price are required",
    });
  }

  if (price !== undefined) {
    const numericPrice = Number(price);

    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({
        status: "fail",
        message: "price must be a non-negative number",
      });
    }
  }

  next();
}

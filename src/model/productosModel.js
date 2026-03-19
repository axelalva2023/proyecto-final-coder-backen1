import { Schema, model } from "mongoose";
import moongosePaginate from "mongoose-paginate-v2";

const productoSchema = new Schema({
    
    title: String,
    price: Number,
    category: {
        type: String,
        index: true
    },
    stock: Number,
    description: String,
    img: String
  
});

productoSchema.plugin(moongosePaginate)

export const productoModel = model("producto", productoSchema);
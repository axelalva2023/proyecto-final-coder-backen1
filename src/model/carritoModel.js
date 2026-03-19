import { Schema, model, Types} from "mongoose"

const cartShema = new Schema({
    productos: {
        type: [
            {
                quantity: Number,
                producto:{
                    type: Types.ObjectId,
                    ref: "producto"
                }
            }
        ]
    },
    default: []
})

cartShema.pre("findOne", function(){
    this.populate("productos.producto")
})

export const cartModel = model("cart", cartShema);
import z from "zod";
export const productschema=z.objext({
    productName:z.string().nonempty({message:"Product Name required"}),
    productName:z.string().nonempty({message:"Price is required"})
})
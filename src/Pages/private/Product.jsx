import {useForm} from "react-hook-form";

function Product(){
    const {register,handleSubmit} = useForm();

    const productSave=(data) =>{
        console.log(data);

    };
    return (
        <>
        <form onSubmit={handleSubmit(productSave)}>
        <label>product Name</label>
        <input type="text" />
        <label>quantity</label>
        <input type="product quantity" />
        <label>product number</label>
        <input type="product number"/>
        <label>product price</label>
        <input type="price"/>
        <label>product expiry date</label>
        <input type="product expiry date"/>

        <button type="submit">Submit</button>

        </form>
        </>
        
    );
    
};
export default Product;
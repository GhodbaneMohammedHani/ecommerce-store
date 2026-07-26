
import { ProductDetail } from "@/components/product-detail";
import { stripe } from "@/lib/stripe";
export default async function ProductsPage({
    params,
}:{
    params: Promise<{
        id:string
    }>;
}) {
    const {id} = await params;
    const product = await stripe.products.retrieve(id,{
        expand: ["default_price"]
    })
    return <ProductDetail product={JSON.parse(JSON.stringify(product))} />
}
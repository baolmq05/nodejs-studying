import { Request, Response } from "express"

const getProductList = async (req: Request, res: Response): Promise<void> => {
    res.render('admin/products/list', {
        title: "Product Page",
        layout: "layouts/admin"
    });
}

export { getProductList }
import { Request, Response } from "express"

const getOrderList = async (req: Request, res: Response): Promise<void> => {
    res.render('admin/orders/list', {
        title: "Order Page",
        layout: "layouts/admin"
    });
}

export { getOrderList }
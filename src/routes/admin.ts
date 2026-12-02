import express, { Express, Request, Response } from 'express';

import { getDashboardPage } from 'controllers/admin/dashboard.controller';
import { getProductList } from 'controllers/admin/product.controller';
import { getOrderList } from 'controllers/admin/order.controller';
import { destroyUser, getUserCreate, getUserEdit, getUserList, updateUser } from 'controllers/admin/user.controller';
import { storeUser } from 'controllers/admin/user.controller';
import fileUploadMiddleware from '../middleware/multer';

const router = express.Router();

const adminRoutes = (app: Express) => {
    router.get('/', getDashboardPage);
    router.get('/products', getProductList);
    router.get('/orders', getOrderList);

    // Users
    router.get('/users', getUserList);
    router.get('/users/create', getUserCreate);
    router.get('/users/edit/:id', getUserEdit);
    router.post('/users/create', fileUploadMiddleware('avatar', 'users'), storeUser);
    router.post('/users/update', fileUploadMiddleware('avatar', 'users'), updateUser);
    router.post('/users/destroy', destroyUser);

    // Products


    app.use('/admin', router);
}

export default adminRoutes;
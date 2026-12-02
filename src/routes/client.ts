import express, { Express } from 'express';

const router = express.Router();

const clientRoutes = (app: Express) => {
    // router.get('/', renderUserList);
    // router.get('/create-user', renderUserCreate);
    // router.post('/create-user', storeUser);
    // router.get('/user/:id', renderUserDetail);
    // router.post('/update-user', updateUser);
    // router.post('/destroy-user/:id', destroyUser);

    app.use('/', router);
}

export default clientRoutes;
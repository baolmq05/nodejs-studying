import express from 'express';
import 'dotenv/config';
import clientRoutes from './routes/client'; //ROUTES
import adminRoutes from 'routes/admin'; //ROUTES
import runSeedDB from 'config/seed'; //DATASEED
import expressLayouts from 'express-ejs-layouts'; //EJS LAYOUT

const app = express();
const port = process.env.PORT;

// config middleware convert data from form to object type
app.use(express.urlencoded({ extended: true }));

// config static files (images, js, css)
app.use(express.static('public'));

// config view engine
app.set('views', __dirname + '/views');
app.set('view engine', 'ejs');

// config layout
app.use(expressLayouts); // EJS LAYOUT
app.set('layout', './layouts/client');

// config router
clientRoutes(app);
adminRoutes(app);

// seed data
runSeedDB();

// app listening
app.listen(port, () => {
    console.log(`My app is running with port: ${port}`);
});


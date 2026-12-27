import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CatalogueComponent } from './components/catalogue/catalogue.component';
import { HowItWorksComponent } from './pages/how-it-works/how-it-works.component';
import {ProductDetailComponent} from "./pages/product-detail/product-detail.component";
import {SetFormComponent} from "./admin/set-form/set-form.component";
import {OverviewComponent} from "./admin/overview/overview.component";
import {AboutUsComponent} from "./pages/about-us/about-us.component";
import {FaqComponent} from "./pages/faq/faq.component";
import {ContactComponent} from "./pages/contact/contact.component";
import {adminGuard} from "./services/admin.guard";
import {AdminLoginComponent} from "./admin/admin-login/admin-login.component";
import {NewsEditorComponent} from "./admin/news-editor/news-editor.component";
import {NewsDetailComponent} from "./pages/news-detail/news-detail.component";
import {NewsComponent} from "./pages/news/news.component";
import {LegoControlEditorComponent} from "./pages/lego-control-editor/lego-control-editor.component";
import {RentalsComponent} from "./admin/rentals/rentals.component";
import {InvoiceComponent} from "./admin/invoice/invoice.component";
import {GiftVoucherComponent} from "./pages/gift-voucher/gift-voucher.component";

export const routes: Routes = [
    {
    path: '',
    component: HomeComponent,
    data: { title: 'Home - Valley Road Bricks' }
    },
    {
    path: 'onze-sets',
    component: CatalogueComponent,
    data: { title: 'Catalogue - Valley Road Bricks' }
    },
    {
        path: 'product/:id',
        component: ProductDetailComponent
    },
    {
    path: 'products',
    redirectTo: 'onze-sets',
    pathMatch: 'full'
    },
    // {
    // path: 'new',
    // component: HowItWorksComponent,
    // data: { title: 'Nieuwe Sets - Valley Road Bricks' }
    // },
    {
    path: 'hoe-het-werkt',
    component: HowItWorksComponent,
    data: { title: 'Hoe Werkt Huren - Valley Road Bricks' }
    },
    {
        path: 'over-ons',
        component: AboutUsComponent
    },
    {
        path: 'faq',
        component: FaqComponent
    },
    {
        path: 'contact',
        component: ContactComponent
    },
    {
        path: 'nieuws',
        component: NewsComponent
    },
    {
        path: 'kadobon',
        component: GiftVoucherComponent
    },
    {
        path: 'nieuws/:id',
        component: NewsDetailComponent
    },
    {
        path: 'admin/login',
        component: AdminLoginComponent
    },
    {
        path: 'admin',
        canActivate: [adminGuard],
        children: [
            {
                path: 'overview',
                component: OverviewComponent,
            },
            {
                path: 'new-form',
                component: SetFormComponent,
            },
            {
                path: 'products/:id',
                component: SetFormComponent,
            },
            {
                path: 'news/new',
                component: NewsEditorComponent,
            },
            {
                path: 'news/edit/:id',
                component: NewsEditorComponent,
            },
            {
                path: 'rentals',
                component: RentalsComponent,
            },
            {
                path: 'lego-control',
                component: LegoControlEditorComponent,
            },
            {
                path: 'invoices/:id',
                component: InvoiceComponent
            }
        ]
    },
];

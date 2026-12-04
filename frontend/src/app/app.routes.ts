import { Routes } from '@angular/router';
import { CarDetails } from './components/car-details/car-details';
import { UserProfile } from './layout/user-profile/user-profile';
import { Contact } from './layout/contact/contact';
import { AboutUs } from './layout/about-us/about-us';
import { Home } from './layout/home/home';
import { Pagenotfound } from './layout/pagenotfound/pagenotfound';
import { SubCategories } from './components/sub-categories/sub-categories';
import { LoginPage } from './layout/login-page/login-page';
import { AuthGuard } from './core/services/auth.guard';
import { AdminGuard } from './core/services/admin.guard';
import { AdminDashboard } from './layout/admin-dashboard/admin-dashboard';
import { UnauthorizedPage } from './layout/unauthorized-page/unauthorized-page';
import { SignupPage } from './layout/signup-page/signup-page';
import { SubcategoryDetails } from './components/subcategory-details/subcategory-details';
import { PrivacyPolicy } from './layout/privacy-policy/privacy-policy';
import { AuthLayout } from './auth-layout/auth-layout';
import { MainLayout } from './main-layout/main-layout';
import { AdpostPage } from './layout/adpost-page/adpost-page';


export const routes: Routes = [
    {
        path: '',
        redirectTo: '/www.PakClassified.com', pathMatch: 'full'
    },

    // Auth Layout
    {
        path: '',
        component: AuthLayout,
        children: [
            {
                path: 'PakClassified/login/form',
                component: LoginPage
            },
            {
                path: 'PakClassified/Signup/form',
                component: SignupPage
            }
        ]
    },


    // Main Layout
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: 'www.PakClassified.com',
                component: Home
            },
            {
                path: 'PakClassified/#info/about',
                component: AboutUs
            },
            {
                path: 'PakClassified/info/contact',
                component: Contact
            },
            {
                path: 'PakClassified/car/latestpost/advertisement/details/:id',
                component: CarDetails
            },
            {
                path: 'PakClassified/search/details/advertisement/result/:id',
                component: CarDetails
            },
            {
                path: 'PakClassified/user/dashboard/post/advertisement/details/:id',
                component: CarDetails,
                canActivate: [AuthGuard]
            },
            {
                path: 'PakClassified/user/advertise/form',
                component: AdpostPage,
                canActivate: [AuthGuard]
            },
            {
                path: 'PakClassified/user/dashboard',
                component: UserProfile,
                canActivate: [AuthGuard]
            },
            {
                path: 'PakClassified/admin/dashboard',
                component: AdminDashboard,
                canActivate: [AdminGuard]
            },
            {
                path: 'Pakclassified/user/unauthorized',
                component: UnauthorizedPage
            },
            {
                path: 'Pakclassified/privacy/policy',
                component: PrivacyPolicy
            },
            {
                path: 'PakClassified/:name/:id',
                component: SubCategories
            },
            {
                path: 'PakClassified/:name/:name/:id',
                component: SubcategoryDetails
            }
        ]
    },


    // Not Found
    {
        path: '**',
        component: Pagenotfound
    }
];

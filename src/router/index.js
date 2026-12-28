import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ArtworkDetailView from '../views/ArtworkDetailView.vue'
import AboutView from '../views/AboutView.vue'
import CommissionsView from '../views/CommissionsView.vue'
import ContactView from '../views/ContactView.vue'
import ShippingPolicyView from '../views/ShippingPolicyView.vue'
import PrivacyPolicyView from '../views/PrivacyPolicyView.vue'
import ReturnsPolicyView from '../views/ReturnsPolicyView.vue'
import TermsConditionsView from '../views/TermsConditionsView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/obra/:id',
    name: 'artwork-detail',
    component: ArtworkDetailView
  },
  {
    path: '/sobre-mi',
    name: 'about',
    component: AboutView
  },
  {
    path: '/encargos',
    name: 'commissions',
    component: CommissionsView
  },
  {
    path: '/contacto',
    name: 'contact',
    component: ContactView
  },
  {
    path: '/politica-de-envios',
    name: 'shipping-policy',
    component: ShippingPolicyView
  },
  {
    path: '/politica-de-privacidad',
    name: 'privacy-policy',
    component: PrivacyPolicyView
  },
  {
    path: '/politica-de-devoluciones',
    name: 'returns-policy',
    component: ReturnsPolicyView
  },
  {
    path: '/terminos-y-condiciones',
    name: 'terms-conditions',
    component: TermsConditionsView
  }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

export default router
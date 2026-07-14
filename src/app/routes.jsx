import { lazy } from "react";
import { Navigate } from "react-router-dom";
import Loadable from "./components/Loadable";
import MatxLayout from "./components/MatxLayout/MatxLayout";
import sessionRoutes from "./views/sessions/session-routes";
import materialRoutes from "app/views/material-kit/MaterialRoutes";


const AppEchart = Loadable(lazy(() => import("app/views/charts/echarts/AppEchart")));
const Analytics = Loadable(lazy(() => import("app/views/dashboard/Analytics")));
const Events = Loadable(lazy(() => import("app/views/events/Events")));
const AddEvents = Loadable(lazy(() => import("app/views/events/shared/EventForm")));
const EventCanceled = Loadable(lazy(() => import("app/views/events/shared/EventCanceled")));
const EditEvents = Loadable(lazy(() => import("app/views/events/shared/EventEditForm")));
const ViewEvent = Loadable(lazy(() => import("app/views/events/shared/EventViewForm")));
const Venues = Loadable(lazy(() => import("app/views/venues/Venues")));
const AddVenues = Loadable(lazy(() => import("app/views/venues/shared/VenueForm")));
const EditVenues = Loadable(lazy(() => import("app/views/venues/shared/VenueEditForm")));
const Prices = Loadable(lazy(() => import("app/views/prices/Prices")));
const AddPrices = Loadable(lazy(() => import("app/views/prices/shared/PricingForm")));
const EditPrices = Loadable(lazy(() => import("app/views/prices/shared/PricingEditForm")));
const Discounts = Loadable(lazy(() => import("app/views/discounts/Discounts")));
const AddDiscounts = Loadable(lazy(() => import("app/views/discounts/shared/DiscountForm")));
const EditDiscounts = Loadable(lazy(() => import("app/views/discounts/shared/DiscountEditForm")));
const Calendar = Loadable(lazy(() => import("app/views/calendar/Calendar")));
const Payments = Loadable(lazy(() => import("app/views/payments/Payments")));
const Users = Loadable(lazy(() => import("app/views/users/Users")));
const AddUsers = Loadable(lazy(() => import("app/views/users/shared/UserForm")));
const EditUsers = Loadable(lazy(() => import("app/views/users/shared/UserEditForm")));
const Donations = Loadable(lazy(() => import("app/views/donations/shared/DonationsTable")));
const AddDonations = Loadable(lazy(() => import("app/views/donations/shared/DonationsForm")));
const Donors = Loadable(lazy(() => import("app/views/donors/Donors")));
const AddDonors = Loadable(lazy(() => import("app/views/donors/shared/DonorsForm")));
const EditDonors = Loadable(lazy(() => import("app/views/donors/shared/DonorsEditForm")));
const ViewDonor = Loadable(lazy(() => import("app/views/donors/shared/DonorsViewForm")));

const routes = [
  { path: "/", element: <Navigate to="/dashboard" /> },
  {
    element: (
      <MatxLayout />
    ),
    children: [
      ...materialRoutes,
      { path: "/dashboard", element: <Analytics /> },
      { path: "/reports", element: <AppEchart /> },
      { path: "/events", element: <Events />},
      { path: "/event/add", element: <AddEvents />},
      { path: "/event/cancel", element: <EventCanceled />},
      { path: "/event/edit", element: <EditEvents />},
      { path: "/event/view", element: <ViewEvent />},
      { path: "/venues", element: <Venues />},
      { path: "/venue/add", element: <AddVenues />},
      { path: "/venue/edit", element: <EditVenues />},
      { path: "/prices", element: <Prices />},
      { path: "/price/add", element: <AddPrices />},
      { path: "/price/edit", element: <EditPrices />},
      { path: "/discounts", element: <Discounts />},
      { path: "/discount/add", element: <AddDiscounts />},
      { path: "/discount/edit", element: <EditDiscounts />},
      { path: "/calendar", element: <Calendar />},
      { path: "/payments", element: <Payments />},
      { path: "/users", element: <Users />},
      { path: "/user/add", element: <AddUsers />},
      { path: "/user/edit", element: <EditUsers />},
      { path: "/donations", element: <Donations />},
      { path: "/donation/add", element: <AddDonations />},
      { path: "/donors", element: <Donors />},
      { path: "/donors/add", element: <AddDonors />},
      { path: "/donors/edit", element: <EditDonors />},
      { path: "/donors/view", element: <ViewDonor />},
    ]
  },
  ...sessionRoutes
];

export default routes;

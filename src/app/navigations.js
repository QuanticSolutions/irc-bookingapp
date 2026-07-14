import { faCalendar, faUsers, faTags, faLocation, faPlus, faDollar, faList, faDonate, faMinus } from '@fortawesome/free-solid-svg-icons';

const navigations = [
  { name: "Dashboard", path: "/dashboard", roles: ["Admin", "Standard"] },
  { name: "Payments List", path: "/payments", roles: ["Admin"] },
  {
    name: "Reports",
    path: "/reports",
    roles: ["Admin"]
  },
  {
    name: "Events",
    children: [
      { name: "Event Calendar", path: "/calendar", icon: faCalendar, roles: ["Admin", "Standard"] },
      { name: "Events List", path: "/events", icon: faList, roles: ["Admin", "Standard"] },
      { name: "Add Events", path: "/event/add", icon: faPlus, roles: ["Admin", "Standard"] },
      { name: "Canceled Events", path: "/event/cancel", icon: faMinus, roles: ["Admin", "Standard"] },
    ],
    roles: ["Admin", "Standard"]
  },
  {
    name: "Venues",
    children: [
      { name: "Venues List", path: "/venues", icon: faLocation, roles: ["Admin"] },
      { name: "Add Venue", path: "/venue/add", icon: faPlus, roles: ["Admin"] },
    ],
    roles: ["Admin"]
  },
  {
    name: "Pricing",
    children: [
      { name: "Pricing List", path: "/prices", icon: faTags, roles: ["Admin", "Standard"] },
      { name: "Add Prices", path: "/price/add", icon: faPlus, roles: ["Admin"] },
    ],
    roles: ["Admin", "Standard"]
  },
  {
    name: "Users",
    children: [
      { name: "Users List", path: "/users", icon: faUsers, roles: ["Admin"] },
      { name: "Add Users", path: "/user/add", icon: faPlus, roles: ["Admin"] },
    ],
    roles: ["Admin"]
  },
  // {
  //   name: "Payments",
  //   children: [
  //     { name: "Payments List", path: "/payments", icon: faDollar, roles:["Admin"] },
  //   ],
  //   roles:["Admin"]
  // },
  // {
  //   name: "Discounts",
  //   children: [
  //     { name: "Discounts List", path: "/discounts", icon: faList, roles: ["Admin", "Standard"] },
  //     { name: "Add Discounts", path: "/discount/add", icon: faPlus, roles: ["Admin"] },
  //   ],
  //   roles: ["Admin", "Standard"]
  // },
  // {
  //   name: "Donors",
  //   children: [
  //     { name: "Donors List", path: "/donors", icon: faList, roles: ["Admin", "Standard"] },
  //     { name: "Add Donors", path: "/donors/add", icon: faPlus, roles: ["Admin"] },
  //   ],
  //   roles: ["Admin", "Standard"]
  // },
   {
    name: "Donations",
    children: [
      { name: "Donations List", path: "/donations", icon: faDonate, roles: ["Admin", "Standard"] },
      { name: "Donation For List", path: "/donors", icon: faList, roles: ["Admin", "Standard"] },
      { name: "Add Donations", path: "/donation/add", icon: faPlus, roles: ["Admin"] },
      { name: "Add Donation For", path: "/donors/add", icon: faPlus, roles: ["Admin"] },
    ],
    roles: ["Admin", "Standard"]
  },
];

export default navigations;

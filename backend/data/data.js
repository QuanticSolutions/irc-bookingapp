const pricingTiers = [
	{
	  id: 1,
	  price: 7000,
	  name: "Majlis-Normal",
	},
	{
	  id: 2,
	  price: 25000,
	  name: "Majlis-Big",
	},
	{
	  id: 3,
	  price: 30000,
	  name: "Nikah",
	},
]

const payments = [
  { id: 1, invoice: 80002, mode:"cash", type:"advance", date:"11-12-2025", amount:1000},
  { id: 2, invoice: 80003, mode:"cash", type:"advance", date:"11-12-2025", amount:2000},
  { id: 3, invoice: 80002, mode:"cash", type:"advance", date:"11-12-2025", amount:2000}
];

const venues = [
  { id: 1, venue: "Aza khana Zainab"},
  { id: 2, venue: "Aza khana Umm Laila"},
  { id: 3, venue: "Aza khana Sakina"},
  { id: 4, venue: "Masjid"},
  { id: 5, venue: "Imam Bargah"},
];

const users = [
  { id: 1, userName: "admin", role: "Admin", password: "admin123" },
  { id: 2, userName: "user1", role: "Standard", password: "user123" },
  { id: 3, userName: "user2", role: "Standard", password: "user456" }
];

const events = [
  { 
    id: 1, 
    invoice: 80002, 
    title: "Meeting", 
    name: "Mustafa",
    email: "kaz@gmail.com",
    address: "XYZ",
    people: 50,
    date: new Date(), 
    eventType: "Majlis-Normal", 
    speaker: "XXX",
    cnic: "42201-XXXXXXX-x",
    location: "Hall A", 
    start: "03:00", 
    end: "04:00",
    amount: 5000, 
    paymentMethod: "Online", 
    created:"admin",
    paid: 3000,
    payment1: 1000,
    payment2: 0,
    payment3: 0,
    payment4: 0,
    reason: "XXX",
    discount: 1000,
    number: "0300-XXXXXXXXX"
  },
  { 
    id: 2, 
    name: "Mustafa",
    email: "kaz@gmail.com",
    invoice: 80003, 
    title: "Meeting-1", 
    date: new Date(), 
    location: "Hall A",  
    start: "01:00", 
    end: "02:00",
    amount: 5000, 
    paymentMethod: "Online", 
    eventType: "Meeting", 
    created:"Mustafa",
    address: "XYZ",
    people: 50,
     paid: 5000,
     payment1: 1000,
     payment2: 0,
     payment3: 0,
     payment4: 0
  },
  { 
    id:3, 
    name: "Mustafa",
    email: "kaz@gmail.com",
    invoice: 80004, 
    title: "Conference", 
    location: "Hall A", 
    cnic: "42201-XXXXXXX",
    start: "11:00", 
    end: "12:00",
    eventType: "Meeting", 
    amount: 5000, 
    paymentMethod: "Online", 
    eventType: "Dars", 
    created:"Mustafa",
    address: "XYZ",
    people: 50,
  paid: 1000,
  payment1: 1000,
  payment2: 0,
  payment3: 0,
  payment4: 0
  },
];

const notifications = [
  {id:1, message:"User 1 created an event", read:false, to:"Admin"},
  {id:2, message:"Admin created an event", read:false, to:"Standard"}
]

const discounts = [
  { id: 1, discountName: "Food", discountAmount: 1000, value: true },
  { id: 2, discountName: "Generator", discountAmount: 15, value: true},
];

const eventDiscounts = [
  { id: 1, eventId: 1, discountId: 1},
  { id: 2, eventId: 1, discountId: 2},
  { id: 3, eventId: 2, discountId: 1},
];


module.exports = { pricingTiers, venues, users, events, notifications, discounts, payments, eventDiscounts };

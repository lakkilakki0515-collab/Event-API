export const users = [
        { id: 1, name:"Admin", email:"admin@gmail.com", password:"admin", role:"organizer" },
];



const events = [
   {id:1,
    title:"Hakthon",
    description:"Coding",
    date:"29-11-2025",
    location:"NCMS",
    organizerId:3
}
];

const tickets = [
    {
        id: 1,
        eventId: 2,
        attendeeId: 2,
        purchaseDate: '2025-07-01T10:30:00.000Z'
    }
];


const database= {
    users,
    events,
    tickets
};

export default database;


const express = require("express");
const { buildSchema } = require("graphql");
const { graphqlHTTP } = require("express-graphql");

const app = express();

// Sample train data
let trains = [
    {
        id: "1",
        name: "Rajdhani Express",
        source: "Delhi",
        destination: "Mumbai",
        seats: 50
    },
    {
        id: "2",
        name: "Shatabdi Express",
        source: "Delhi",
        destination: "Agra",
        seats: 30
    }
];

// GraphQL Schema
const schema = buildSchema(`
    type Train {
        id: ID!
        name: String!
        source: String!
        destination: String!
        seats: Int!
    }

    type Query {
        getTrains: [Train]
        getTrain(id: ID!): Train
    }

    type Mutation {
        addTrain(
            name: String!,
            source: String!,
            destination: String!,
            seats: Int!
        ): Train

        bookTicket(id: ID!): Train
    }
`);

// Resolver functions
const root = {

    // Get all trains
    getTrains: () => trains,

    // Get train by ID
    getTrain: ({ id }) => {
        return trains.find(train => train.id === id);
    },

    // Add new train
    addTrain: ({ name, source, destination, seats }) => {
        const newTrain = {
            id: String(Date.now()),
            name,
            source,
            destination,
            seats
        };

        trains.push(newTrain);
        return newTrain;
    },

    // Book railway ticket
    bookTicket: ({ id }) => {
        const train = trains.find(t => t.id === id);

        if (!train) {
            throw new Error("Train not found");
        }

        if (train.seats <= 0) {
            throw new Error("No seats available");
        }

        train.seats--;

        return train;
    }
};

// GraphQL endpoint
app.use("/graphql", graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(3001, () => {
    console.log("Railway Ticket Booking API running on port 3001");
});
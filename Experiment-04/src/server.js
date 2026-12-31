
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const schema = require('./schema');

const students = [
    { id: '1', name: 'Harshita', course: 'CSE', age: 19 },
    { id: '2', name: 'Aditi', course: 'CSE', age: 20 },
    { id: '3', name: 'Rahul', course: 'IT', age: 21 }
];

const root = {
    students: () => students,
    student: ({ id }) => students.find(s => s.id === id)
};

const app = express();

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(4000, () => {
    console.log('GraphQL server running at http://localhost:4000/graphql');
});

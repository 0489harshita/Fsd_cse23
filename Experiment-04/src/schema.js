
const { buildSchema } = require('graphql');

const schema = buildSchema(`
    type Student {
        id: ID!
        name: String!
        course: String!
        age: Int!
    }

    type Query {
        students: [Student]
        student(id: ID!): Student
    }
`);

module.exports = schema;

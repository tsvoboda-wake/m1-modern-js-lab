import { users } from './data.js';

const findUserById = (userId) => {
  const user = users.find(u => u.id === userId);
  if (user) {
    const { name } = user;
    // the user object might not necessarily have a name property
    // use ternary to handle such scenario
    return name ? `Found user ${name}.` : "Error: Name not found";
  }
  return "Error: User not found";
}

console.log('Testing with invalid user...', findUserById(5));
console.log('Testing with valid user...', findUserById(2));
// test user object that is missing name
console.log('Testing with user missing name...', findUserById(4));
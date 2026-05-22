import { users } from './data.js';

function findUserById(userId) {
  const user = users.find(u => u.id === userId);
  if (user) {
    const { name } = user;
    return `Found user ${name}.`;
  }
  return "Error: User not found";
}

console.log('Testing with invalid user...', findUserById(4));
console.log('Testing with valid user...', findUserById(2));
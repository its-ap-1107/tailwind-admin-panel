const fs = require('fs');
const path = require('path');


const usersFile = path.join(__dirname, '../data/users.json');

const readUsers = () => {
  const data = fs.readFileSync(usersFile);
  return JSON.parse(data);
};

const writeUsers = (users) => {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
};

module.exports = { readUsers, writeUsers };
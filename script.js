const users = [
  { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
  { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
  { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
  { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];


function getActiveUsers(usersArray) {
  return usersArray.filter(user => user.isActive === true);
}


const getUserNames = (usersArray) => {
  return usersArray.map(user => user.name);
};


function findUserById(usersArray, id) {
  const foundUser = usersArray.find(user => user.id === id);
  return foundUser ? foundUser : null;
}


function getUsersStatistics(usersArray) {
  const total = usersArray.length;
  const active = usersArray.filter(user => user.isActive).length;
  const inactive = total - active;

  return {
    total: total,
    active: active,
    inactive: inactive
  };
}


function getAverageAge(usersArray) {
  const sum = usersArray.reduce((acc, user) => {
    return acc + user.age;
  }, 0);

  return sum / usersArray.length;
}


function groupUsersByCity(usersArray) {
  return usersArray.reduce((acc, user) => {
    if (!acc[user.city]) {
      acc[user.city] = [];
    }

    acc[user.city].push(user);
    return acc;
  }, {});
}

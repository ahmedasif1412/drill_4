/*


Q3 Find all users with masters Degree.



*/

function allMasters(userObj) {
  let mastersName = [];
  for (let users in userObj) {
    let user = userObj[users];
    for (let details in user) {
      if (user[details] === "Masters") {
        mastersName.push(users);
      }
    }
  }
  return mastersName;
}

module.exports = allMasters;

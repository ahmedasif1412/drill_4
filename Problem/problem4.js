/*


Q4 Group users based on their Programming language mentioned in their designation.


*/

function groupByProgLang(userObj) {
  let groupProg = {
    Golang: [],
    Javascript: [],
    Python: [],
  };
  for (let users in userObj) {
    let user = userObj[users];
    for (let details in user) {
      if (details === "desgination") {
        if (user[details].includes("Golang")) {
          groupProg["Golang"].push(users);
        } else if (user[details].includes("Javascript")) {
          groupProg["Javascript"].push(users);
        } else if (user[details].includes("Python")) {
          groupProg["Python"].push(users);
        }
      }
    }
  }
  return groupProg;
}

module.exports = groupByProgLang;

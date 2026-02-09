/*


Q2 Find all users staying in Germany.



*/

function allGermans(userObj) {
  let germanName = [];
  for (let name in userObj) {
    let details = userObj[name];
    for (let detail in details) {
      if (details[detail] === "Germany") {
        germanName.push(name);
      }
    }
  }
  return germanName;
}

module.exports = allGermans;

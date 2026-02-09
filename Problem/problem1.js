/*
Q1 Find all users who are interested in playing video games.
*/

function videogameUsers(userObj) {
  let allVideogamePlayers = [];
  for (let users in userObj) {
    let names = userObj[users];

    for (let details in names) {
      let interests = names[details];

      if (Array.isArray(interests)) {
        for (let i = 0; i < interests.length; i++) {
          if (interests[i].includes("Video Games")) {
            allVideogamePlayers.push(users);
          }
        }
      }
    }
  }
  return allVideogamePlayers;
}

module.exports = videogameUsers;

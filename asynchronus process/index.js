const token = ~~[Math.random() * 12345678];
const pictures = ["1.jpg", "2.jpg", "3.jpg"];

function login(username, callback) {
  console.log("process memvalidasi data");
  setTimeout(() => {
    callback({ token, username });
  }, 200);
}

function getUser(token) {
  if (token) return { apiKey: "ckey123" };
}

function getPictures(apiKey) {
  if (apiKey) return pictures;
}
login("chandra ", function (result) {
  console.log("kelas =>", result);
});

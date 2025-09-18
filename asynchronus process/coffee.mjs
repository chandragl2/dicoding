export function makecoffee(name, callback) {
  const estimationtime = 5000;
  let isSuccess = false;
  const inSecond = Math.ceil(estimationtime / 1000);
  console.log(
    `Mohon menunggu. Pramusaji sedang membuatkan kopi dalam ${inSecond} detik`
  );

  setTimeout(() => {
    const number = Math.random();
    if (number > 0.4) {
      isSuccess = true;
    }

    if (!isSuccess) {
      callback(new Error("gagal membuatkan kopi"), null);
      return;
    }

    console.log("pramusaji selesai membuat kopi");
    callback(null, name);
  }, estimationtime);
}

export function sendCoffee(name, callback) {
  const estimationtime = 2000;
  let isSuccess = false;
  console.log("pramusaji sedang mengantarkan pesanan");

  setTimeout(() => {
    const number = Math.random();
    if (number > 0.3) {
      isSuccess = true;
    }

    if (!isSuccess) {
      callback(new Error("gagal mengantarkan kopi"), null);
      return;
    }
    console.log("pramusaji sudah sampai dimeja");
    callback(null, name);
  }, estimationtime);
}

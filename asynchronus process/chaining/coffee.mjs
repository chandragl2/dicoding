export function makeCoffee(name) {
  return new Promise((resolve, reject) => {
    const estimationtime = 2000;
    let isSuccess = false;

    const inSecond = Math.ceil(estimationtime / 1000);
    console.log(
      `mohon menunggu. pramusaji sedang membuatkan kopi dalam ${inSecond}`
    );
    setTimeout(() => {
      const number = Math.random();
      if (number > 0.3) {
        isSuccess = true;
      }

      if (!isSuccess) {
        reject(new Error("maaf kopi gagal dibuatkan"));
        return;
      }

      console.log("pramusaji selesai membuat kopi. ");
      resolve(name);
    }, estimationtime);
  });
}

export function sendCoffee(name) {
  return new Promise((resolve, reject) => {
    const estimationtime = 1000;
    let isSuccess = false;

    const inSecond = Math.ceil(estimationtime / 1000);
    console.log(
      `Mohon menunggu, pramusaji sedang membuat kopi dalam ${inSecond}`
    );

    setTimeout(() => {
      const number = Math.random();
      if (number > 0.1) {
        isSuccess = true;
      }
      if (!isSuccess) {
        reject(new Error("maaf kopi gagal dibuat"));
        return;
      }

      console.log("pramusaji selesai membuat kopi");
      resolve(name);
    }, estimationtime);
  });
}

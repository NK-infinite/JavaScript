

function getData() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Founding Data"), 3000);
  });
}

async function showData() {
  console.log("Fetching");
  let result = await getData(); // wait unitl the promise resolves
  console.log(result);
}

showData();


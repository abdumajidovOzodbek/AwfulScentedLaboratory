
const URL = "https://m.avtoelon.uz/uz/a/show/7183747?advertPosition=1";

async function sendRequests() {
  const requests = Array.from({ length: 20 }, () =>
    fetch(URL).then(res => res.text())
  );

  const results = await Promise.all(requests);
  console.log(results.length);
}

sendRequests();
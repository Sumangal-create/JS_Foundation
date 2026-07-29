function Fetchdata() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject({ name: "Google", URL: "https://google.com" });
    }, 3000);
  });
}

async function GetUserdata() {
  try {
    console.log("Fetching User data...");
    const Userdata = await Fetchdata();
    console.log("User data Fetched Successfully!");

    console.log("User data:", Userdata);
  } catch (error) {
    console.log("Error Fetching the data", error);
  }
}

GetUserdata();

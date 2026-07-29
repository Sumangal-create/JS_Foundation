function FetchPostdata() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Post data Fetched");
    }, 3000);
  });
}

function fetchCommentdata() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Comment Data Fetched");
    }, 3000);
  });
}

async function GetBlogData() {
  try {
    console.log("Fetching Blog data");
    const Blogdata = await FetchPostdata();
    const Commentdata = await fetchCommentdata();
    console.log("Fetching Complete!");
  } catch (error) {
    console.error("Error Fetching the data", error);
  }
}

GetBlogData();

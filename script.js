

// readmore

function readmore1() {
   let extraContent = document.getElementById("extraContent1");
   let readMoreLink = document.getElementById("readMore");

    if (extraContent.hidden) {
        extraContent.hidden = false;
        readMoreLink.innerHTML = "Read less...";
    } else {
        extraContent.hidden = true;
        readMoreLink.innerHTML = "Read more...";
    }

  }
  
  function readmore2() {
   let extraContent = document.getElementById("extraContent2");
   let readMoreLink = document.getElementById("readMore2");

    if (extraContent.hidden) {
        extraContent.hidden = false;
        readMoreLink.innerHTML = "Read less...";
    } else {
        extraContent.hidden = true;
        readMoreLink.innerHTML = "Read more...";
    }
}

// readmore

// image hide

function hideImage() {
  let image = document.querySelector("img");
  let btn = document.getElementById("hideButton");

  if (image.style.display === "none") {
    image.style.display = "block";
    btn.textContent = "Click to Hide Image";
  } else {
    image.style.display = "none";
    btn.textContent = "Click to Show Image";
  }
}


// image swipe


let images = [
  "./image1.jpg",
  "./image2.jpg",

];

function swipeImage() {
  let image = document.getElementById("newsImage");

  let randomIndex = Math.floor(Math.random() * images.length);

  image.src = images[randomIndex];
}

 // Ads list
    let ads = [
      "🔥 Mega Sale: 50% OFF on Shoes!",
      "🎉 Buy 1 Get 1 Free – Limited Time!",
      "🍔 Hungry? Order Food Now & Save!",
      "📱 Latest iPhone Launch – Pre-order!",
      "🎬 Free Movie Streaming for 7 Days!"
    ];
    let randomAd = ads[Math.floor(Math.random() * ads.length)];
    let time = Math.floor(Math.random() * 4000) + 1000;

    setTimeout(() => {
      document.getElementById("adText").innerText = randomAd;
      document.getElementById("adBox").classList.add("show");
    }, time);

    function closeAd() {
      let box = document.getElementById("adBox");
      box.classList.remove("show");
      setTimeout(() => { box.style.display = "none"; }, 500); // smooth hide
    }

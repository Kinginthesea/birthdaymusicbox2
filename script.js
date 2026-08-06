document.querySelector(".play-button").addEventListener("click", function(){

    console.log("按鈕被點了！");

    let img = document.querySelector(".home-page");

    img.src = "images/home-page2.png";

    setTimeout(function(){

        location.href = "song.html";

    },1000);


    
});


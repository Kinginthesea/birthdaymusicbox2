let songs = [
    {
        title: "積雨雲",
        artist: "鄭興",
        image: "music/song1.png",
        spotify: "https://open.spotify.com/track/4T7yiPEz253oXfRzMDXaDa?si=a129bf816a3b4a3c"
    },
    {
        title: "29",
        artist: "許鈞",
        image: "music/song2.png",
        spotify: "https://open.spotify.com/track/09rCjAdSWXAP0RU3NUhZvR?si=59e19c287a754ff9"
    },
    {
        title: "而立",
        artist: "韋禮安",
        image: "music/song3.png",
        spotify: "https://open.spotify.com/track/3py3M94fZstAHokADQpOu3?si=506abd47845b4df7"
    },
     {
        title: "願你愛自己，就像我愛你一樣",
        artist: "Crispy脆樂團",
        image: "music/song4.png",
        spotify: "https://open.spotify.com/track/0xme1uL6BTAkjQdHGW66aA?si=3cdf917556b049b2"
    },
         {
        title: "狼",
        artist: "李浩瑋",
        image: "music/song5.png",
        spotify: "https://open.spotify.com/track/1jJz2i6JFiUAu6sp0bxDQe?si=92a7ab7503ae45cb"
    },
        {
        title: "缸",
        artist: "草東沒有派對",
        image: "music/song6.png",
        spotify: "https://open.spotify.com/track/2OL3D6q6Qs1PY0NV3u4dNu?si=be1e7994d9c7487e"
    },
        {
        title: "The Hardes part",
        artist: "Alexander23",
        image: "music/song7.png",
        spotify: "https://open.spotify.com/track/1ODRbz1jZsSrTkpTVcYElX?si=f1cb30652c0e4fd0"
    },
       {
        title: "流出海口的河",
        artist: "康士坦的變化球",
        image: "music/song8.png",
        spotify: "https://open.spotify.com/track/3Ddx51fiOKxm1YAqyA1SET?si=5fc8f29c469c4be2"
    },
      {
        title: "小紫aka給我錢",
        artist: "芒果醬",
        image: "music/song9.png",
        spotify: "https://open.spotify.com/track/4FZ4qOboa8lShfJM83N3Pf?si=871c8a6ad1ee4d85"
    },
    {
        title: "漫漫",
        artist: "麋先生",
        image: "music/song10.png",
        spotify: "https://open.spotify.com/track/4zleQZmg4SlB5t81TME1ro?si=549252c7bf0b478a"
    },
      {
        title: "Lost the wild",
        artist: "Walk the moon",
        image: "music/song11.png",
        spotify: "https://open.spotify.com/track/0M1A9wInEHilyWkh4I8tWo?si=2382aae85a964d31"
    },
      {
        title: "Wherever You Are",
        artist: "ONE OK ROCK",
        image: "music/song12.png",
        spotify: "https://open.spotify.com/track/6kjnGjYMk9YAtH1BMD311b?si=27f66ced33544c6b"
    },
     {
        title: "月旁月光",
        artist: "怕胖團",
        image: "music/song13.png",
        spotify: "https://open.spotify.com/track/7kiJ8wTTBHMWo7ppC9BkoD?si=0dd8c4007b4949c4"
    },
         {
        title: "天空織成",
        artist: "Who Cares胡凱兒",
        image: "music/song14.png",
        spotify: "https://open.spotify.com/track/6aIhcxSuHUEzDMR8FYyVFn?si=ba30d43f790a4723"
    },
             {
        title: "Lemon",
        artist: "時代少年團TNT",
        image: "music/song15.png",
        spotify: "https://www.youtube.com/watch?v=MZpZahKtyVo"
    }
];


let button = document.querySelector(".song-back");
let card = document.querySelector(".song-back");
let spotifyButton = document.querySelector(".spotify");

let selectedSong;

button.addEventListener("click", function(){

    console.log("按鈕被點了！");

let randomIndex = Math.floor(Math.random() * songs.length);

selectedSong = songs[randomIndex];

card.src = selectedSong.image;



});

spotifyButton.addEventListener("click", function(){

    if(selectedSong){
        window.open(selectedSong.spotify);
    }

});


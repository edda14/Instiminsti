let posts = [
    {
        "name": "heni_",
        "location": "Rosenheim",
        "profilepicture": "img/profilpictures/3.png",
        "postdate": "1d",
        "image": "img/4.png",
        "liked": false,
        "likes": 24,
        "descripiton": "Heute war ein schöner Tag",
        "comments": ["<b>julsino</b> Wow", "<b>Lena_</b> Wo genau war das?"]

    },
    {
        "name": "mutti",
        "location": "Bern",
        "profilepicture": "img/profilpictures/6.png",
        "postdate": "5h",
        "image": "img/9.png",
        "liked": false,
        "likes": 3,
        "descripiton": "Erfolgreicher Seminartag",
        "comments": ["<b>nbshantis</b> Danke für Alles! <3",]

    },
    {
        "name": "nbshantis",
        "location": "",
        "postdate": "2d",
        "profilepicture": "img/profilpictures/13.png",
        "image": "img/10.png",
        "liked": false,
        "likes": 58,
        "descripiton": "Love",
        "comments": ["<b>julsino</b> <3", "<b>heni_</b> Süß"],

    },
    {
        "name": "muh",
        "location": "Samerberg",
        "postdate": "2h",
        "profilepicture": "img/profilpictures/5.png",
        "image": "img/18.png",
        "liked": false,
        "likes": 12,
        "descripiton": "work",
        "comments": ["<b>heni_</b> liebs",],

    },
    {
        "name": "sam",
        "location": "Rosenheim",
        "postdate": "1d",
        "profilepicture": "img/profilpictures/7.png",
        "image": "img/22.png",
        "liked": false,
        "likes": 132,
        "descripiton": "Miau",
        "comments": ["<b>heni_</b> Flausch", "<b>julsino</b> Lieblingskater", "<b>domoschki</b> Saaammmyyy!"],

    },
    {
        "name": "healthy",
        "location": "München",
        "postdate": "1h",
        "profilepicture": "img/profilpictures/27.png",
        "image": "img/26.png",
        "liked": false,
        "likes": 1265,
        "descripiton": "Heute haben wir mal etwas anderes gekocht, Rezept findet ihr in den Kommentaren",
        "comments": ["<b>dieter</b> Wird direkt nachgekocht", "<b>Lena_</b> ich liebe eure Rezepte", "<b>heni_</b>   @Julsino"],
    }
];
load();


function render() {
    document.getElementById("content").innerHTML = '';
    for (let i = 0; i < posts.length; i++) {
        let post = posts[i];


        const liked = post.liked || false;
        

        document.getElementById("content").innerHTML += generatePost(i, post);
        updateLikeButton(i, liked);

        let postcomment = document.getElementById(`postComment${i}`);
        for (let j = 0; j < post['comments'].length; j++) {
            const comment = post['comments'][j];
            postcomment.innerHTML += `<p>${comment}</p>`;
        }
    }
}


function generatePost(i, p) {
    return `
    <div class="post">
      <div class="profil"> 
        <div class="profilinfo">
            <img class="postprofilepicture" src="${p['profilepicture']}">
            <div class="unterinfo">
                <div class="namedate">
                    <p class="name">${p['name']}</p>
                    <p class="postdate">•</p>
                    <p class="postdate">${p['postdate']}</p>
                </div>
                <p class="location">${p['location']}</p>
            </div>
        </div>
        <i class="fa-solid fa-ellipsis points"></i>
      </div>
      <img class="postpicture" src="${p['image']}">
      <div class="reactions">
        <div class="icondiv">
            <div class="reactionsdiv">
             <i onclick="like(${i})" id="emptyheart${i}" class="fa-regular fa-heart iconrct "></i>
             <i onclick="like(${i})" id="fullheart${i}" class="fa-solid fa-heart d-none heart"></i>
             <i class="fa-regular fa-comment iconrct"></i>
             <i class="fa-regular fa-paper-plane iconrct"></i>
             </div>
             <i class="fa-regular fa-bookmark iconrct"></i>    
        </div>
         <b id="likeCounter${i}">Gefällt ${p['likes']} Mal</b>
         <p> <b class="hover">${p['name']}</b> ${p["descripiton"]} </p>
         <p class="hover" id="closecomments${i}" onclick="openComments(${i})">Alle ${p['comments'].length} Kommentare ansehen</p><p onclick="closeComments(${i})" id="arrow${i}" class="d-none hover">Kommentare schließen</p>
         <div id="openComments${i}" class="d-none">
         <p id="postComment${i}"></p>
         </div>

         <div class="comment">
             <input class="input" id="postinput${i}" placeholder="Kommentieren..." type="text">
             <div>
             <button onclick="addComment(${i})">Posten</button><i class="fa-regular fa-face-smile smile"></i>
             </div>
         </div>
      </div>
    </div>`;
}


function updateLikeButton(i, liked) {
    const emptyheartButton = document.getElementById(`emptyheart${i}`);
    const fullheartButton = document.getElementById(`fullheart${i}`);
    if (liked) {
        emptyheartButton.classList.add('d-none');
        fullheartButton.classList.remove('d-none');
    } else {
        emptyheartButton.classList.remove('d-none');
        fullheartButton.classList.add('d-none');
    }
}


function like(i) {
    let currentLike = posts[i].likes;
    let liked = posts[i].liked;
    let likeCounter = document.getElementById(`likeCounter${i}`);

    if (!liked) {
        currentLike++;
        posts[i].liked = true;
        posts[i].likes = currentLike;
        document.getElementById(`emptyheart${i}`).classList.add('d-none');
        document.getElementById(`fullheart${i}`).classList.remove('d-none');
        likeCounter.innerHTML = `Gefällt ${posts[i]['likes']} Mal`;
    }
    else {
        currentLike--;
        posts[i].liked = false;
        posts[i].likes = currentLike;
        document.getElementById(`emptyheart${i}`).classList.remove('d-none');
        document.getElementById(`fullheart${i}`).classList.add('d-none');
        likeCounter.innerHTML = `Gefällt ${posts[i]['likes']} Mal`;
    }
    save();
}


function addComment(i) {
    let newComment = document.getElementById(`postinput${i}`).value;
    if (newComment == "") {
        alert("Kommentar eingeben");
    } else {
        let myName = "<b>julsino </b>";
        let myComment = `${myName} ${newComment}`;
        posts[i]["comments"].push(myComment);

        render();
        save();
        openComments(i);
    }
}


function openComments(i) {
    document.getElementById(`openComments${i}`).classList.remove('d-none');
    document.getElementById(`closecomments${i}`).classList.add('d-none');
    document.getElementById(`arrow${i}`).classList.remove('d-none');

}


function closeComments(i) {
    document.getElementById(`openComments${i}`).classList.add('d-none');
    document.getElementById(`closecomments${i}`).classList.remove('d-none');
    document.getElementById(`arrow${i}`).classList.add('d-none');
}


function save() {
    localStorage.setItem("posts", JSON.stringify(posts));
}


function load() {
    let storageAsText = localStorage.getItem("posts");

    if (storageAsText) {
        posts = JSON.parse(storageAsText);
    }
}





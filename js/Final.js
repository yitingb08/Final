document.getElementById("year").textContent = new Date().getFullYear();

/*
//Adapted from Youji Hounao
//Source: https://juejin.cn/post/7359490238416519206
//Modified for the SI539 Final Project.
*/

/*
Adapted from Yuying Qianduan
Source: https://juejin.cn/post/7423618547363266611
Modified for the SI539 Final Project.
*/

var gamecases = document.querySelectorAll(".game-case");

gamecases.forEach(function (gamecase) {

    var cover = gamecase.querySelector(".front-cover");


    var click = false;

    if (cover) {

        cover.addEventListener("click", function () {

            if (click == false) {

                cover.style.transform = "rotateY(-180deg)";
                gamecase.style.transform = "translateX(50%)";

                click = true;

            } else {

                cover.style.transform = "rotateY(0deg)";
                gamecase.style.transform = "translateX(0)";

                click = false;

            }

        });

    }
});

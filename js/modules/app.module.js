(function () {
  "use strict";
  var app = angular.module("app", ["ngRoute"]);

  app.constant("userInfos", {
    isUserLoggedIn: false,
    username: "",
  });

  app.config([
    "$routeProvider",
    "$locationProvider",
    function ($routeProvider, $locationProvider) {
      $locationProvider.hashPrefix("");
      $routeProvider
        .when("/login", {
          templateUrl: "/html/login.html",
          controller: "LoginController",
          guestOnly: true,
        })
        .when("/home", {
          templateUrl: "/html/home.html",
          controller: "HomeController",
          requireAuth: true,
        })
        .when("/about", {
          templateUrl: "/html/about.html",
          controller: "AboutController",
          requireAuth: true,
        })
        .when("/blogs", {
          templateUrl: "/html/blogs.html",
          controller: "BlogsController",
          requireAuth: true,
        })
        .otherwise({
          redirectTo: "/login",
        });
    },
  ]);

  app.run([
    "userInfos",
    function (userInfos) {
      var _userInfos = JSON.parse(localStorage.getItem("user_infos"));
      if (!_userInfos) return;
      console.log("APP.RUN", { userInfos });
      userInfos.isUserLoggedIn = _userInfos.isUserLoggedIn;
      userInfos.username = _userInfos.username;
    },
  ]);
})();

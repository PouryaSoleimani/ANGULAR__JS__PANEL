(function () {
  "use strict";
  var app = angular.module("app", ["ngRoute"]);

  app.constant("userInfos", {
    isUserLoggedIn: false,
    username: "",
    userPhoneNumber: "",
  });

  app.config([
    "$routeProvider",
    "$locationProvider",
    function ($routeProvider, $locationProvider) {
      $locationProvider.hashPrefix("");
      $routeProvider
        .when("/home", {
          templateUrl: "/html/home.html",
          controller: "HomeController",
        })
        .when("/about", {
          templateUrl: "/html/about.html",
          controller: "AboutController",
        })
        .when("/blogs", {
          templateUrl: "/html/blogs.html",
          controller: "BlogsController",
        })
        .otherwise({
          redirectTo: "/home",
        });
    },
  ]);
  console.log("HOME");
})();

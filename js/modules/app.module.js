(function () {
  "use strict"
  var app = angular.module("app", ["ngRoute"]);

  app.config(["$routeProvider", "$locationProvider",
    function ($routeProvider, $locationProvider) {
      $locationProvider.hashPrefix("")
      $routeProvider
        .when("/home", {
          templateUrl: "/html/home.html",
          controller: "HomeController",
        })
        .when('/about', {
          templateUrl: '/html/about.html',
          controller: "AboutController"
        })
        .otherwise({
          redirectTo: "/home",
        })
    }])
  console.log('HOME')
})()


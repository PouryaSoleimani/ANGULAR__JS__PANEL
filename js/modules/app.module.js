(function () {
  "use strict"
  var app = angular.module("app", ["ngRoute"]);

  app.config(["$routeProvider", "$locationProvider", function ($routeProvider, $locationProvider) {
    $locationProvider.hashPrefix("")
    $routeProvider
      .when("/home", {
        templateUrl: "home.html",
        controller: "HomeController",
      })
      .otherwise({
        redirectTo: "/home",
      })
  }])
  console.log('HOME')
})()


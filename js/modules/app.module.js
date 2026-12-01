(function () {
  "use strict"
  var app = angular.module('app', ['ngRoute']);
  app.config(["$routeProvider", function ($routeProvider) {
    $routeProvider.when('/about', {
      templateUrl: './../html/HOME.html',
      controller: 'HomeController'
    });
  }])
})()
